
"use client";

import { useState } from "react";
import { Ruler, Weight } from "lucide-react";

import InputField from "./InputField";

type BodyStepProps = {
  height: string;
  weight: string;
  onChange: (field: string, value: string) => void;
};

export default function BodyStep({
  height,
  weight,
  onChange,
}: BodyStepProps) {
  const [heightUnit, setHeightUnit] = useState<"cm" | "ft">("cm");
  const [weightUnit, setWeightUnit] = useState<"kg" | "lbs">("kg");

  // Height is always stored in CM.
  const totalInches = height ? Number(height) / 2.54 : 0;

  let feetValue = "";
  let inchesValue = "";

  if (height && Number.isFinite(totalInches)) {
    let ft = Math.floor(totalInches / 12);
    let inch = Math.round(totalInches - ft * 12);

    if (inch === 12) {
      ft += 1;
      inch = 0;
    }

    feetValue = String(ft);
    inchesValue = String(inch);
  }

  // CM -> FT + INCH
  const handleHeightUnitChange = (unit: "cm" | "ft") => {
    if (unit === heightUnit) return;
    setHeightUnit(unit);
  };

  const updateHeightFromImperial = (
    feet: string,
    inches: string
  ) => {
    const total =
      Number(feet || 0) * 12 +
      Number(inches || 0);

    if (total > 0) {
      onChange("height", (total * 2.54).toFixed(1));
    } else {
      onChange("height", "");
    }
  };

  const handleFeetChange = (value: string) => {
    updateHeightFromImperial(value, inchesValue);
  };

  const handleInchesChange = (value: string) => {
    updateHeightFromImperial(feetValue, value);
  };

  // Weight is always stored in KG.
  const handleWeightUnitChange = (unit: "kg" | "lbs") => {
    if (unit === weightUnit) return;
    setWeightUnit(unit);
  };

  const displayedWeight =
    weight && Number.isFinite(Number(weight))
      ? weightUnit === "kg"
        ? weight
        : (Number(weight) * 2.20462).toFixed(1)
      : "";

  const handleWeightChange = (value: string) => {
    if (!value) {
      onChange("weight", "");
      return;
    }

    if (weightUnit === "kg") {
      onChange("weight", value);
      return;
    }

    const kg = Number(value) / 2.20462;

    onChange(
      "weight",
      Number.isFinite(kg) ? kg.toFixed(1) : ""
    );
  };

  return (
    <div className="space-y-6">
      {/* HEIGHT */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-sm font-medium text-gray-700">
            Height
          </label>

          <div className="flex overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
            <button
              type="button"
              onClick={() => handleHeightUnitChange("cm")}
              className={`px-3 py-1.5 text-xs font-medium transition ${
                heightUnit === "cm"
                  ? "bg-black text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              cm
            </button>

            <button
              type="button"
              onClick={() => handleHeightUnitChange("ft")}
              className={`px-3 py-1.5 text-xs font-medium transition ${
                heightUnit === "ft"
                  ? "bg-black text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              ft / in
            </button>
          </div>
        </div>

        {heightUnit === "cm" ? (
          <InputField
            label=""
            icon={Ruler}
            type="number"
            placeholder=""
            value={height}
            onChange={(e) => onChange("height", e.target.value)}
          />
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <InputField
              label=""
              icon={Ruler}
              type="number"
              placeholder=""
              value={feetValue}
              onChange={(e) => handleFeetChange(e.target.value)}
            />

            <InputField
              label=""
              icon={Ruler}
              type="number"
              placeholder=""
              value={inchesValue}
              onChange={(e) => handleInchesChange(e.target.value)}
            />
          </div>
        )}

        <p className="mt-2 text-xs text-gray-500">
          {heightUnit === "cm"
            ? "Enter height in centimeters"
            : "Enter feet and inches"}
        </p>
      </div>

      {/* WEIGHT */}
      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-sm font-medium text-gray-700">
            Weight
          </label>

          <div className="flex overflow-hidden rounded-lg border border-gray-200 bg-gray-50">
            <button
              type="button"
              onClick={() => handleWeightUnitChange("kg")}
              className={`px-3 py-1.5 text-xs font-medium transition ${
                weightUnit === "kg"
                  ? "bg-black text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              kg
            </button>

            <button
              type="button"
              onClick={() => handleWeightUnitChange("lbs")}
              className={`px-3 py-1.5 text-xs font-medium transition ${
                weightUnit === "lbs"
                  ? "bg-black text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              lbs
            </button>
          </div>
        </div>

        <InputField
          label=""
          icon={Weight}
          type="number"
          placeholder={weightUnit === "kg" ? "" : ""}
          value={displayedWeight}
          onChange={(e) => handleWeightChange(e.target.value)}
        />

        <p className="mt-2 text-xs text-gray-500">
          {weightUnit === "kg"
            ? "Weight in kilograms"
            : "Weight in pounds"}
        </p>
      </div>
    </div>
  );
}
