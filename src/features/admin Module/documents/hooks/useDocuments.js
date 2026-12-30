import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteDocumentApi,
  downloadDocumentApi,
  getDocumentsApi,
  updateDocumentApi,
  uploadDocumentApi,
} from "../api/documentApi";
import { DOCUMENT_LIST_LIMIT } from "../constants/documentConstants";
import { useDebouncedValue } from "../../../../shared/hooks/useDebouncedValue";

const emptyFilters = { search: "", category: "", status: "", sort: "newest" };

export const useDocuments = () => {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState(emptyFilters);

  let queryFilters = { ...filters, search: useDebouncedValue(filters.search) };

  let query = useQuery({
    queryKey: ["documents", page, queryFilters],
    queryFn: () =>
      getDocumentsApi({ page, limit: DOCUMENT_LIST_LIMIT, ...queryFilters }),
    placeholderData: (prev) => prev,
  });

  // deleting the last document on the last page leaves that page empty
  let totalPages = query.data?.pagination.totalPages;
  useEffect(() => {
    if (totalPages && page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const setFilter = (name, value) => {
    setPage(1);
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const resetFilters = () => {
    setPage(1);
    setFilters(emptyFilters);
  };

  return { ...query, filters, setFilter, resetFilters, setPage };
};

const saveToDevice = ({ blob, fileName }) => {
  let url = URL.createObjectURL(blob);
  let link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(url);
};

export const useDocumentMutations = () => {
  let queryClient = useQueryClient();
  const onSuccess = () => queryClient.invalidateQueries({ queryKey: ["documents"] });

  let upload = useMutation({ mutationFn: uploadDocumentApi, onSuccess });
  let update = useMutation({ mutationFn: updateDocumentApi, onSuccess });
  let remove = useMutation({ mutationFn: deleteDocumentApi, onSuccess });
  let download = useMutation({
    mutationFn: downloadDocumentApi,
    onSuccess: saveToDevice,
  });

  return { upload, update, remove, download };
};
