"use client"

import { useEffect, useState } from "react"

export default function CurrentYear() {
  const [year, setYear] = useState<number | null>(null)

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  return <span>{year ?? new Date().getFullYear()}</span>
}
