import imageFragment from "./image";
import seoFragment from "./seo";

const productFragment = /* GraphQL */ `
  fragment product on Product {
    id
    handle
    availableForSale
    title
    description
    descriptionHtml
    options {
      id
      name
      values
    }
    priceRange {
      maxVariantPrice {
        amount
        currencyCode
      }
      minVariantPrice {
        amount
        currencyCode
      }
    }
    variants(first: 250) {
      edges {
        node {
          id
          title
          availableForSale
          quantityAvailable
          selectedOptions {
            name
            value
          }
          price {
            amount
            currencyCode
          }
        }
      }
    }
    featuredImage {
      ...image
    }
    images(first: 20) {
      edges {
        node {
          ...image
        }
      }
    }
    media(first: 20) {
      edges {
        node {
          mediaContentType
          alt
          ... on Video {
            id
            sources {
              url
              mimeType
              width
              height
            }
            previewImage {
              url
              altText
              width
              height
            }
          }
          ... on ExternalVideo {
            id
            host
            originUrl
            previewImage {
              url
              altText
              width
              height
            }
          }
          ... on MediaImage {
            id
            image {
              url
              altText
              width
              height
            }
          }
        }
      }
    }
    seo {
      ...seo
    }
    tags
    updatedAt
    metafields(identifiers: [
      { namespace: "custom", key: "poids" },
      { namespace: "custom", key: "materiau" },
      { namespace: "custom", key: "certification" },
      { namespace: "custom", key: "longueur" },
      { namespace: "custom", key: "diametre" },
      { namespace: "custom", key: "reference_fabricant" },
      { namespace: "custom", key: "marque" },
      { namespace: "custom", key: "norme" }
    ]) {
      namespace
      key
      value
      type
    }
  }
  ${imageFragment}
  ${seoFragment}
`;

export default productFragment;
