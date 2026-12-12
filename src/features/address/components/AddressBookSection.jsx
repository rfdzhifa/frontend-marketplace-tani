import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { MapPin, Pencil, Plus, Star, Trash2 } from "lucide-react";
import { Alert } from "../../../components/atoms/Alert";
import { Badge } from "../../../components/atoms/Badge";
import { Button } from "../../../components/atoms/Button";
import {
  useAddresses,
  useCreateAddress,
  useDeleteAddress,
  useSetDefaultAddress,
  useUpdateAddress,
} from "../hooks/useAddresses";
import { AddressFormDialog } from "./AddressFormDialog";

function formatRegionLine(address) {
  const rtRw =
    address.rt || address.rw
      ? `RT ${address.rt || "-"} / RW ${address.rw || "-"}`
      : null;

  return [
    rtRw,
    address.villageName,
    address.districtName,
    address.regencyName,
    address.provinceName,
    address.postalCode,
  ]
    .filter(Boolean)
    .join(", ");
}

function AddressBookSkeleton() {
  return (
    <div className="space-y-3" aria-busy="true" aria-label="Memuat buku alamat">
      {[1, 2].map((item) => (
        <div key={item} className="border-border rounded-md border p-4 sm:p-5">
          <div className="flex items-center justify-between gap-4">
            <div className="bg-media-bg h-5 w-32 animate-pulse rounded-sm" />
            <div className="bg-media-bg h-8 w-24 animate-pulse rounded-sm" />
          </div>
          <div className="bg-media-bg mt-3 h-4 w-48 animate-pulse rounded-sm" />
          <div className="bg-media-bg mt-2 h-4 w-full animate-pulse rounded-sm" />
          <div className="bg-media-bg mt-1.5 h-4 w-3/4 animate-pulse rounded-sm" />
        </div>
      ))}
    </div>
  );
}

export function AddressBookSection() {
  const addressesQuery = useAddresses();
  const createMutation = useCreateAddress();
  const updateMutation = useUpdateAddress();
  const deleteMutation = useDeleteAddress();
  const setDefaultMutation = useSetDefaultAddress();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [deletingAddress, setDeletingAddress] = useState(null);

  const addresses = addressesQuery.data || [];
  const isMutating =
    createMutation.isPending ||
    updateMutation.isPending ||
    deleteMutation.isPending ||
    setDefaultMutation.isPending;

  const activeMutationError = createMutation.error || updateMutation.error;
  const activeError = activeMutationError?.response?.data?.message || "";
  const activeFieldErrors = Array.isArray(
    activeMutationError?.response?.data?.errors,
  )
    ? activeMutationError.response.data.errors
    : [];

  const handleOpenCreate = () => {
    createMutation.reset();
    updateMutation.reset();
    setEditingAddress(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (address) => {
    createMutation.reset();
    updateMutation.reset();
    setEditingAddress(address);
    setIsFormOpen(true);
  };

  const handleSubmitForm = async (payload) => {
    try {
      if (editingAddress?.id) {
        await updateMutation.mutateAsync({
          addressId: editingAddress.id,
          payload,
        });
      } else {
        await createMutation.mutateAsync(payload);
      }
      setIsFormOpen(false);
      setEditingAddress(null);
    } catch {
      // Error feedback is handled by mutation hooks and Alert banner.
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingAddress?.id) {
      return;
    }
    try {
      await deleteMutation.mutateAsync(deletingAddress.id);
      setDeletingAddress(null);
    } catch {
      // Error toast is handled by mutation hook.
    }
  };

  return (
    <section
      aria-labelledby="address-book-heading"
      className="border-border bg-surface mt-6 rounded-md border p-6 sm:p-8"
    >
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="bg-primary-100 text-primary-800 flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2
              id="address-book-heading"
              className="text-h3 text-ink font-semibold"
            >
              Buku Alamat
            </h2>
            <p className="text-body-sm text-ink-soft">
              Kelola daftar alamat pengiriman untuk checkout yang lebih cepat.
            </p>
          </div>
        </div>

        <Button
          type="button"
          size="sm"
          onClick={handleOpenCreate}
          disabled={addressesQuery.isLoading}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Tambah Alamat
        </Button>
      </div>

      {addressesQuery.isLoading ? (
        <AddressBookSkeleton />
      ) : addressesQuery.isError ? (
        <Alert
          variant="error"
          title="Gagal memuat buku alamat"
          action={
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => addressesQuery.refetch()}
            >
              Coba lagi
            </Button>
          }
        >
          {addressesQuery.error?.response?.data?.message ||
            "Daftar alamat belum dapat dimuat saat ini."}
        </Alert>
      ) : addresses.length === 0 ? (
        <div className="border-border bg-canvas rounded-md border border-dashed px-4 py-8 text-center">
          <MapPin
            className="text-ink-muted mx-auto h-8 w-8"
            aria-hidden="true"
          />
          <p className="text-body text-ink mt-2 font-medium">
            Belum ada alamat tersimpan
          </p>
          <p className="text-body-sm text-ink-soft mt-1">
            Tambahkan alamat pengiriman Anda agar lebih mudah saat checkout.
          </p>
          <Button
            type="button"
            size="sm"
            className="mt-4"
            onClick={handleOpenCreate}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Tambah Alamat Pertama
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {addresses.map((address) => (
            <article
              key={address.id}
              className="border-border rounded-md border p-4 transition-colors sm:p-5"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-body text-ink font-semibold">
                      {address.label}
                    </span>
                    {address.isDefault && (
                      <Badge tone="success" withDot>
                        Alamat Utama
                      </Badge>
                    )}
                  </div>

                  {(address.recipientName || address.phone) && (
                    <p className="text-body-sm text-ink font-medium">
                      {address.recipientName}
                      {address.recipientName && address.phone && " \u2022 "}
                      {address.phone && (
                        <span className="text-ink-soft font-normal">
                          {address.phone}
                        </span>
                      )}
                    </p>
                  )}

                  {address.fullAddress && (
                    <p className="text-body-sm text-ink-soft">
                      {address.fullAddress}
                    </p>
                  )}
                  {formatRegionLine(address) && (
                    <p className="text-caption text-ink-muted">
                      {formatRegionLine(address)}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                  {!address.isDefault && (
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      disabled={isMutating}
                      onClick={() => setDefaultMutation.mutate(address.id)}
                    >
                      <Star className="h-3.5 w-3.5" aria-hidden="true" />
                      Jadikan Utama
                    </Button>
                  )}

                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    disabled={isMutating}
                    onClick={() => handleOpenEdit(address)}
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    Edit
                  </Button>

                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    disabled={isMutating}
                    onClick={() => setDeletingAddress(address)}
                    className="text-danger-600 hover:bg-danger-50 hover:text-danger-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Hapus
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      <AddressFormDialog
        open={isFormOpen}
        onOpenChange={(nextOpen) => {
          setIsFormOpen(nextOpen);
          if (!nextOpen) {
            setEditingAddress(null);
          }
        }}
        initialAddress={editingAddress}
        isSubmitting={createMutation.isPending || updateMutation.isPending}
        errorMessage={activeError}
        fieldErrors={activeFieldErrors}
        onSubmit={handleSubmitForm}
      />

      <Dialog.Root
        open={Boolean(deletingAddress)}
        onOpenChange={(nextOpen) => {
          if (!nextOpen && !deleteMutation.isPending) {
            setDeletingAddress(null);
          }
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="bg-ink/40 fixed inset-0 z-40 backdrop-blur-[1px]" />
          <Dialog.Content className="bg-surface border-border fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-md border p-6 shadow-lg focus:outline-none">
            <Dialog.Title className="text-h4 text-ink font-semibold">
              Hapus Alamat
            </Dialog.Title>
            <Dialog.Description className="text-body-sm text-ink-soft mt-2">
              Apakah Anda yakin ingin menghapus alamat{" "}
              <span className="text-ink font-medium">
                {deletingAddress?.label}
              </span>
              ? Tindakan ini tidak dapat dibatalkan.
            </Dialog.Description>
            <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="secondary"
                disabled={deleteMutation.isPending}
                onClick={() => setDeletingAddress(null)}
              >
                Batal
              </Button>
              <Button
                type="button"
                variant="danger"
                isLoading={deleteMutation.isPending}
                onClick={handleConfirmDelete}
              >
                Ya, Hapus
              </Button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
