/**
 * Demo photography. All images are from Unsplash (free Unsplash License, commercial use allowed,
 * no attribution required) and stored in /public/images. Replace them with the hotel's own
 * photos later by overwriting the files with the same names.
 *
 * Source photo ids (https://images.unsplash.com/photo-<id>):
 *   tower-night     1601785491008-d1153dfadd57   lobby-dark   1660557989695-14fac79c086d
 *   city-night      1692154600992-463fa9b27abd   lobby-light  1782890790046-2aefb0b503cb
 *   room-deluxe     1618773928121-c32242e63f39   room-avenue  1631049552057-403cdb8f0658
 *   room-skyline    1562438668-bcf0ca6578f0      room-penthouse 1768144092684-c1a5dd6c7aad
 *   breakfast       1596701062351-8c2c14d1fdd0   bathroom     1576698483491-8c43f0862543
 *   dining-ember    1774989423979-6a7bf5add3f0   dining-room  1766832255363-c9f060ade8b0
 *   bar             1572116469696-31de0f17cc34   cocktail     1470337458703-46ad1756a187
 *   spa-massage     1544161515-4ab6ce6db874      spa-pool     1776763255290-147d82e85c08
 *   rooftop-pool    1773994788136-64d0896159e6   orchid       1775406714722-0baba4e872e5
 *   lounge-green    1602364557801-8908351b0c7e
 */
import type { StaticImageData } from "next/image";
import towerNight from "../../public/images/tower-night.jpg";
import cityNight from "../../public/images/city-night.jpg";
import lobbyDark from "../../public/images/lobby-dark.jpg";
import lobbyLight from "../../public/images/lobby-light.jpg";
import roomDeluxe from "../../public/images/room-deluxe.jpg";
import roomAvenue from "../../public/images/room-avenue.jpg";
import roomSkyline from "../../public/images/room-skyline.jpg";
import roomPenthouse from "../../public/images/room-penthouse.jpg";
import breakfast from "../../public/images/breakfast.jpg";
import bathroom from "../../public/images/bathroom.jpg";
import diningEmber from "../../public/images/dining-ember.jpg";
import diningRoom from "../../public/images/dining-room.jpg";
import bar from "../../public/images/bar.jpg";
import cocktail from "../../public/images/cocktail.jpg";
import spaMassage from "../../public/images/spa-massage.jpg";
import spaPool from "../../public/images/spa-pool.jpg";
import rooftopPool from "../../public/images/rooftop-pool.jpg";
import orchid from "../../public/images/orchid.jpg";
import loungeGreen from "../../public/images/lounge-green.jpg";

export const PHOTOS = {
  towerNight,
  cityNight,
  lobbyDark,
  lobbyLight,
  roomDeluxe,
  roomAvenue,
  roomSkyline,
  roomPenthouse,
  breakfast,
  bathroom,
  diningEmber,
  diningRoom,
  bar,
  cocktail,
  spaMassage,
  spaPool,
  rooftopPool,
  orchid,
  loungeGreen,
} satisfies Record<string, StaticImageData>;

/** Photo for each suite, keyed by suite slug. */
export const SUITE_PHOTOS: Record<string, StaticImageData> = {
  "deluxe-king": roomDeluxe,
  "avenue-suite": roomAvenue,
  "skyline-suite": roomSkyline,
  "green-orchid-penthouse": roomPenthouse,
};

/** Photo for each venue, keyed by venue slug. */
export const VENUE_PHOTOS: Record<string, StaticImageData> = {
  ember: diningEmber,
  altitude: bar,
  maison: breakfast,
};
