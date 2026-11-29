export async function getAvailableArchiveCategories<T extends string>(
  categories: T[],
  fetchCategory: (category: T) => Promise<{ data: unknown }>,
): Promise<T[]> {
  const results = await Promise.allSettled(categories.map(fetchCategory));

  return categories.filter((_, index) => {
    const result = results[index];
    if (result.status === "rejected") {
      console.error("Could not check archive category", result.reason);
      return true;
    }

    return Array.isArray(result.value.data) && result.value.data.length > 0;
  });
}
