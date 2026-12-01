"use client";

import { useEffect } from "react";
import { initializeInteractions } from "./initializePortfolio";

export default function Interactions() {
  useEffect(() => initializeInteractions(), []);
  return null;
}

