package com.margelo.nitro.deviceinfo

/**
 * Estimates the year a flagship with similar performance was released, from the physical memory.
 * Extends Facebook's year-class RAM table with later memory sizes.
 */
internal object DeviceYearClass {
  private const val MB = 1024L * 1024L

  fun fromTotalMemory(bytes: Long): Double? {
    if (bytes <= 0) return null
    val year = when {
      bytes <= 768 * MB -> 2010
      bytes <= 1024 * MB -> 2011
      bytes <= 1536 * MB -> 2012
      bytes <= 2048 * MB -> 2013
      bytes <= 3072 * MB -> 2014
      bytes <= 4096 * MB -> 2016
      bytes <= 6144 * MB -> 2018
      bytes <= 8192 * MB -> 2020
      bytes <= 12288 * MB -> 2022
      else -> 2024
    }
    return year.toDouble()
  }
}
