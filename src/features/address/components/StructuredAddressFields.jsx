import { useEffect } from "react";
import { Alert } from "../../../components/atoms/Alert";
import { Input } from "../../../components/atoms/Input";
import { Textarea } from "../../../components/atoms/Textarea";
import { FormField } from "../../../components/molecules/FormField";
import { cn } from "../../../utils/cn";
import {
  useDistricts,
  useProvinces,
  useRegencies,
  useVillages,
} from "../hooks/useRegions";

const SELECT_BASE_CLASSES =
  "bg-surface text-body h-11 w-full rounded-sm border px-3.5 transition-colors duration-150 ease-out motion-reduce:transition-none focus-visible:border-primary-600 focus-visible:ring-primary-100 focus-visible:ring-2 focus-visible:outline-none";

function RegionSelect({
  id,
  value,
  options,
  placeholder,
  isLoading,
  disabled,
  hasError,
  onChange,
}) {
  return (
    <select
      id={id}
      value={value}
      disabled={disabled || isLoading}
      aria-invalid={hasError ? "true" : "false"}
      onChange={onChange}
      className={cn(
        SELECT_BASE_CLASSES,
        value ? "text-ink" : "text-gray-400",
        hasError
          ? "border-danger-600 focus-visible:border-danger-600 focus-visible:ring-danger-50"
          : "border-border",
        (disabled || isLoading) &&
          "bg-canvas text-ink-soft focus-visible:border-border cursor-not-allowed focus-visible:ring-0",
      )}
    >
      <option value="" className="text-gray-400">
        {isLoading ? "Memuat..." : placeholder}
      </option>
      {options.map((item) => (
        <option key={item.code} value={item.code} className="text-ink">
          {item.name}
        </option>
      ))}
    </select>
  );
}

export function StructuredAddressFields({
  register,
  setValue,
  watch,
  errors = {},
  disabled = false,
  idPrefix = "address",
}) {
  const provinceCode = watch("provinceCode") || "";
  const regencyCode = watch("regencyCode") || "";
  const districtCode = watch("districtCode") || "";
  const villageCode = watch("villageCode") || "";
  const hasNoRtRw = Boolean(watch("hasNoRtRw"));

  const provincesQuery = useProvinces();
  const isProvinceFallback = provincesQuery.isError;

  const regenciesQuery = useRegencies(provinceCode, {
    enabled: !isProvinceFallback,
  });
  const isRegencyFallback = isProvinceFallback || regenciesQuery.isError;

  const districtsQuery = useDistricts(regencyCode, {
    enabled: !isRegencyFallback,
  });
  const isDistrictFallback = isRegencyFallback || districtsQuery.isError;

  const villagesQuery = useVillages(districtCode, {
    enabled: !isDistrictFallback,
  });
  const isVillageFallback = isDistrictFallback || villagesQuery.isError;

  const hasRegionFallback =
    isProvinceFallback ||
    isRegencyFallback ||
    isDistrictFallback ||
    isVillageFallback;

  useEffect(() => {
    if (isProvinceFallback) {
      setValue("provinceCode", "");
    }
  }, [isProvinceFallback, setValue]);

  useEffect(() => {
    if (isRegencyFallback) {
      setValue("regencyCode", "");
    }
  }, [isRegencyFallback, setValue]);

  useEffect(() => {
    if (isDistrictFallback) {
      setValue("districtCode", "");
    }
  }, [isDistrictFallback, setValue]);

  useEffect(() => {
    if (isVillageFallback) {
      setValue("villageCode", "");
    }
  }, [isVillageFallback, setValue]);

  const provinces = provincesQuery.data || [];
  const regencies = regenciesQuery.data || [];
  const districts = districtsQuery.data || [];
  const villages = villagesQuery.data || [];

  const handleProvinceChange = (event) => {
    const selectedCode = event.target.value;
    const selected = provinces.find((item) => item.code === selectedCode);

    setValue("provinceCode", selected?.code || "", {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("provinceName", selected?.name || "", {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("regencyCode", "");
    setValue("regencyName", "");
    setValue("districtCode", "");
    setValue("districtName", "");
    setValue("villageCode", "");
    setValue("villageName", "");
  };

  const handleRegencyChange = (event) => {
    const selectedCode = event.target.value;
    const selected = regencies.find((item) => item.code === selectedCode);

    setValue("regencyCode", selected?.code || "", {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("regencyName", selected?.name || "", {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("districtCode", "");
    setValue("districtName", "");
    setValue("villageCode", "");
    setValue("villageName", "");
  };

  const handleDistrictChange = (event) => {
    const selectedCode = event.target.value;
    const selected = districts.find((item) => item.code === selectedCode);

    setValue("districtCode", selected?.code || "", {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("districtName", selected?.name || "", {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("villageCode", "");
    setValue("villageName", "");
  };

  const handleVillageChange = (event) => {
    const selectedCode = event.target.value;
    const selected = villages.find((item) => item.code === selectedCode);

    setValue("villageCode", selected?.code || "", {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("villageName", selected?.name || "", {
      shouldDirty: true,
      shouldValidate: true,
    });
  };

  const handleToggleNoRtRw = (event) => {
    const checked = event.target.checked;
    setValue("hasNoRtRw", checked, { shouldDirty: true, shouldValidate: true });
    if (checked) {
      setValue("rt", "", { shouldDirty: true, shouldValidate: true });
      setValue("rw", "", { shouldDirty: true, shouldValidate: true });
    }
  };

  return (
    <div className="space-y-4">
      <input type="hidden" {...register("provinceCode")} />
      <input type="hidden" {...register("regencyCode")} />
      <input type="hidden" {...register("districtCode")} />
      <input type="hidden" {...register("villageCode")} />

      {hasRegionFallback && (
        <Alert variant="info" title="Mode input wilayah manual aktif">
          Daftar wilayah tidak dapat dimuat dari server saat ini. Anda tetap
          dapat mengisi nama wilayah secara manual di bawah.
        </Alert>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField
          id={`${idPrefix}-province`}
          label="Provinsi"
          isRequired
          error={errors.provinceName?.message}
        >
          {isProvinceFallback ? (
            <Input
              id={`${idPrefix}-province`}
              placeholder="Contoh: Jawa Barat"
              disabled={disabled}
              hasError={Boolean(errors.provinceName)}
              {...register("provinceName", {
                onChange: () => setValue("provinceCode", ""),
              })}
            />
          ) : (
            <RegionSelect
              id={`${idPrefix}-province`}
              value={provinceCode}
              options={provinces}
              placeholder="Pilih provinsi"
              isLoading={provincesQuery.isLoading}
              disabled={disabled}
              hasError={Boolean(errors.provinceName)}
              onChange={handleProvinceChange}
            />
          )}
        </FormField>

        <FormField
          id={`${idPrefix}-regency`}
          label="Kabupaten / Kota"
          isRequired
          error={errors.regencyName?.message}
        >
          {isRegencyFallback ? (
            <Input
              id={`${idPrefix}-regency`}
              placeholder="Contoh: Kab. Bandung"
              disabled={disabled}
              hasError={Boolean(errors.regencyName)}
              {...register("regencyName", {
                onChange: () => setValue("regencyCode", ""),
              })}
            />
          ) : (
            <RegionSelect
              id={`${idPrefix}-regency`}
              value={regencyCode}
              options={regencies}
              placeholder="Pilih kabupaten/kota"
              isLoading={regenciesQuery.isLoading}
              disabled={disabled || !provinceCode}
              hasError={Boolean(errors.regencyName)}
              onChange={handleRegencyChange}
            />
          )}
        </FormField>

        <FormField
          id={`${idPrefix}-district`}
          label="Kecamatan"
          isRequired
          error={errors.districtName?.message}
        >
          {isDistrictFallback ? (
            <Input
              id={`${idPrefix}-district`}
              placeholder="Contoh: Bojongsoang"
              disabled={disabled}
              hasError={Boolean(errors.districtName)}
              {...register("districtName", {
                onChange: () => setValue("districtCode", ""),
              })}
            />
          ) : (
            <RegionSelect
              id={`${idPrefix}-district`}
              value={districtCode}
              options={districts}
              placeholder="Pilih kecamatan"
              isLoading={districtsQuery.isLoading}
              disabled={disabled || !regencyCode}
              hasError={Boolean(errors.districtName)}
              onChange={handleDistrictChange}
            />
          )}
        </FormField>

        <FormField
          id={`${idPrefix}-village`}
          label="Kelurahan / Desa"
          isRequired
          error={errors.villageName?.message}
        >
          {isVillageFallback ? (
            <Input
              id={`${idPrefix}-village`}
              placeholder="Contoh: Lengkong"
              disabled={disabled}
              hasError={Boolean(errors.villageName)}
              {...register("villageName", {
                onChange: () => setValue("villageCode", ""),
              })}
            />
          ) : (
            <RegionSelect
              id={`${idPrefix}-village`}
              value={villageCode}
              options={villages}
              placeholder="Pilih kelurahan/desa"
              isLoading={villagesQuery.isLoading}
              disabled={disabled || !districtCode}
              hasError={Boolean(errors.villageName)}
              onChange={handleVillageChange}
            />
          )}
        </FormField>
      </div>

      <div className="space-y-3">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <FormField
            id={`${idPrefix}-rt`}
            label="RT"
            error={errors.rt?.message}
            placeholder="001"
            inputMode="numeric"
            maxLength={3}
            disabled={disabled || hasNoRtRw}
            {...register("rt")}
          />

          <FormField
            id={`${idPrefix}-rw`}
            label="RW"
            error={errors.rw?.message}
            placeholder="005"
            inputMode="numeric"
            maxLength={3}
            disabled={disabled || hasNoRtRw}
            {...register("rw")}
          />

          <FormField
            id={`${idPrefix}-postal-code`}
            label="Kode Pos"
            isRequired
            error={errors.postalCode?.message}
            placeholder="40257"
            inputMode="numeric"
            maxLength={5}
            disabled={disabled}
            {...register("postalCode")}
          />
        </div>

        <label
          htmlFor={`${idPrefix}-no-rt-rw`}
          className="text-body-sm text-ink inline-flex cursor-pointer items-center gap-2 select-none"
        >
          <input
            id={`${idPrefix}-no-rt-rw`}
            type="checkbox"
            checked={hasNoRtRw}
            disabled={disabled}
            onChange={handleToggleNoRtRw}
            className="border-border text-primary-600 focus:ring-primary-600 h-4 w-4 rounded-xs"
          />
          <span>Alamat ini tidak memiliki RT/RW</span>
        </label>
      </div>

      <FormField
        id={`${idPrefix}-full-address`}
        label="Alamat Lengkap"
        isRequired
        error={errors.fullAddress?.message}
        helperText="Cantumkan nama jalan, nomor rumah, blok, atau patokan lokasi."
      >
        <Textarea
          id={`${idPrefix}-full-address`}
          rows={3}
          placeholder="Contoh: Jl. Telekomunikasi No. 1, Blok B2 (dekat gerbang utama)"
          disabled={disabled}
          hasError={Boolean(errors.fullAddress)}
          {...register("fullAddress")}
        />
      </FormField>
    </div>
  );
}
