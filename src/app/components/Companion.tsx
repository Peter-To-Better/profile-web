"use client";

import { useEffect } from "react";
import { mountCompanion } from "../lib/companion";

export default function Companion() {
  useEffect(() => mountCompanion(), []);
  return null;
}
