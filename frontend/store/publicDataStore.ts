import { create } from "zustand";
import { treatmentsApi, Treatment } from "@/lib/api/treatments";
import { doctorsApi, Doctor } from "@/lib/api/doctors";
import { galleryApi, GalleryItem } from "@/lib/api/gallery";
import { testimonialsApi, Testimonial } from "@/lib/api/testimonials";
import { blogsApi, Blog } from "@/lib/api/blogs";

interface PublicDataStore {
  treatments: Treatment[];
  doctors: Doctor[];
  gallery: GalleryItem[];
  testimonials: Testimonial[];
  blogs: Blog[];
  loading: boolean;
  error: string | null;
  fetched: boolean;

  fetchAllData: () => Promise<void>;
}

let isFetching = false;

export const usePublicDataStore = create<PublicDataStore>((set, get) => ({
  treatments: [],
  doctors: [],
  gallery: [],
  testimonials: [],
  blogs: [],
  loading: false,
  error: null,
  fetched: false,

  fetchAllData: async () => {
    // Prevent duplicate concurrent fetch calls
    if (isFetching || get().fetched) return;

    isFetching = true;
    set({ loading: true, error: null });
    try {
      // Stagger requests slightly to avoid rate limiting
      const treatments = await treatmentsApi.listActive();
      const doctors = await doctorsApi.listActive();
      const gallery = await galleryApi.listPublic();
      const testimonials = await testimonialsApi.listPublic();
      const blogs = await blogsApi.listPublished();

      set({
        treatments,
        doctors,
        gallery,
        testimonials,
        blogs,
        loading: false,
        fetched: true,
      });
    } catch (err) {
      set({
        error: err instanceof Error ? err.message : "Failed to fetch data",
        loading: false,
      });
    } finally {
      isFetching = false;
    }
  },
}));
