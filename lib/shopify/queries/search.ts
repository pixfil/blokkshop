export const predictiveSearchQuery = /* GraphQL */ `
  query predictiveSearch($query: String!, $limit: Int!, $types: [PredictiveSearchType!]) {
    predictiveSearch(query: $query, limit: $limit, types: $types) {
      products {
        id
        handle
        title
        featuredImage {
          url
          altText
          width
          height
        }
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
      }
      collections {
        id
        handle
        title
        image {
          url
          altText
          width
          height
        }
      }
      articles {
        id
        handle
        title
        image {
          url
          altText
          width
          height
        }
        blog {
          handle
        }
      }
    }
  }
`;
