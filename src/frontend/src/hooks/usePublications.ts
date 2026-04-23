import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { createActor } from "../backend";
import type {
  AddPublicationRequest,
  Faculty,
  PublicationFilters,
  PublicationWithFaculty,
  UpdatePublicationRequest,
} from "../types";
import { SortOrder } from "../types";

export function usePublications(
  filters: PublicationFilters = {},
  sortOrder: SortOrder = SortOrder.YearDesc,
) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PublicationWithFaculty[]>({
    queryKey: ["publications", filters, sortOrder],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPublications(filters, sortOrder);
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePublication(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<PublicationWithFaculty | null>({
    queryKey: ["publication", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getPublication(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useFaculty() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Faculty[]>({
    queryKey: ["faculty"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFaculty();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddPublication() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<bigint, Error, AddPublicationRequest>({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Not connected");
      return actor.addFacultyAndPublication(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["publications"] });
      queryClient.invalidateQueries({ queryKey: ["faculty"] });
      toast.success("Publication added successfully!");
    },
    onError: (err) => {
      toast.error(`Failed to add publication: ${err.message}`);
    },
  });
}

export function useUpdatePublication() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<void, Error, UpdatePublicationRequest>({
    mutationFn: async (req) => {
      if (!actor) throw new Error("Not connected");
      return actor.updatePublication(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["publications"] });
      queryClient.invalidateQueries({ queryKey: ["publication"] });
      toast.success("Publication updated successfully!");
    },
    onError: (err) => {
      toast.error(`Failed to update: ${err.message}`);
    },
  });
}

export function useDeletePublication() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<void, Error, bigint>({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Not connected");
      return actor.deletePublication(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["publications"] });
      toast.success("Publication deleted.");
    },
    onError: (err) => {
      toast.error(`Failed to delete: ${err.message}`);
    },
  });
}
