const withdrawnCategoryId = "672e281b594fc61eeaf887f0";
const withdrawnProductIds = [
  "673cb9560da4bc413f2835e9",
  "6729ffbbced3f55ef81dcb2b",
  "673c9db10da4bc413f282343",
];

export const publishedCategoryFilter = { _id: { $ne: withdrawnCategoryId } };
export const publishedProductFilter = {
  _id: { $nin: withdrawnProductIds },
  category: { $ne: withdrawnCategoryId },
};
