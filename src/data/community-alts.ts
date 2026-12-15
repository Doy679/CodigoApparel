/**
 * What each built-in community photo shows, for screen readers and search engines.
 * People are described, never named. Add a line here when a photo is added to COMMUNITY_IMAGES.
 */
const COMMUNITY_IMAGE_ALTS: Record<string, string> = {
  "/images/community/comm-1.jpg":
    "Customer holding up a black acid wash Codigo tee with a gold back print on a rooftop at night",
  "/images/community/comm-2.jpg":
    "Customer in a Codigo tee on a mountain ridge above the sea under a blue sky",
  "/images/community/comm-3.jpg":
    "Back view of a customer indoors wearing a black acid wash Codigo tee with a gold and red back print",
  "/images/community/comm-4.jpg":
    "Back view of a customer wearing a Codigo graphic tee beside a parked vehicle",
  "/images/community/comm-5.jpg":
    "Customer in an office hallway holding a black acid wash Codigo tee up over their face",
  "/images/community/comm-6.jpg":
    "Customer beside a row of lockers holding a black acid wash Codigo tee by the shoulders",
  "/images/community/comm-7.jpg":
    "Customer standing in an office wearing a white Codigo tee and black shorts",
  "/images/community/new-comm-1.jpg":
    "Back view of a customer in a Codigo graphic tee sitting on a stool at an office desk",
  "/images/community/new-comm-2.jpg":
    "Smiling customer holding a Codigo package in front of a wall of lockers",
  "/images/community/new-comm-3.jpg":
    "Customer in a white polo holding up a black acid wash Codigo tee in a hallway",
  "/images/community/new-comm-4.jpg":
    "Customer in a floral shirt holding two Codigo packages up over their face",
  "/images/community/new-comm-5.jpg":
    "Customer wearing a white Codigo tee and holding a Codigo package in a hallway",
  "/images/community/new-comm-6.jpg":
    "Two customers in Codigo tees on a hilltop with green hills behind them",
  "/images/community/new-comm-7.jpg": "Customer sitting indoors in an oversized black Codigo tee",
  "/images/community/new-comm-8.jpg":
    "Customer in an office holding a Codigo package against their chest",
  "/images/community/new-comm-9.jpg":
    "Customer holding a Codigo package up over their face with both hands",
  "/images/community/new-comm-10.jpg":
    "Two customers standing together, one holding up a black Codigo tee",
  "/images/community/new-comm-11.jpg": "Customer in a green sweater hugging a Codigo package",
  "/images/community/new-comm-12.jpg":
    "Smiling customer in a glass-walled office holding a Codigo package",
  "/images/community/new-comm-13.jpg":
    "Two customers holding Codigo packages beside a motorcycle on a side road",
  "/images/community/new-comm-14.jpg":
    "Customer holding a black acid wash Codigo tee up over their face in front of a glass wall",
  "/images/community/new-comm-15.jpg":
    "Customer in a black acid wash Codigo tee and white skirt holding a Codigo package",
  "/images/community/new-comm-16.png":
    "Back view of a customer walking through a lobby in a Codigo graphic tee",
  "/images/community/new-comm-17.jpg":
    "Customer outdoors in a black acid wash Codigo tee and a cap, looking to the side"
};

/**
 * Alt text for a community photo. Photos added later from the admin have no written description,
 * so they get a numbered one instead of none. `position` starts at 0.
 */
export function getCommunityAlt(src: string, position: number): string {
  return COMMUNITY_IMAGE_ALTS[src] ?? `Codigo community photo ${position + 1}`;
}

/** The same list without repeats. The first copy of each image keeps its place. */
export function uniqueImages(images: string[]): string[] {
  return [...new Set(images)];
}
