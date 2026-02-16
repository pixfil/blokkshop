import imageFragment from "../fragments/image";
import seoFragment from "../fragments/seo";

export const getBlogArticlesQuery = /* GraphQL */ `
  query getBlogArticles($handle: String!, $first: Int = 20) {
    blog(handle: $handle) {
      articles(first: $first, sortKey: PUBLISHED_AT, reverse: true) {
        edges {
          node {
            id
            title
            handle
            content
            contentHtml
            excerpt
            excerptHtml
            image {
              ...image
            }
            seo {
              ...seo
            }
            publishedAt
            updatedAt
          }
        }
      }
    }
  }
  ${imageFragment}
  ${seoFragment}
`;

export const getBlogArticleQuery = /* GraphQL */ `
  query getBlogArticle($blogHandle: String!, $articleHandle: String!) {
    blog(handle: $blogHandle) {
      articleByHandle(handle: $articleHandle) {
        id
        title
        handle
        content
        contentHtml
        excerpt
        excerptHtml
        image {
          ...image
        }
        seo {
          ...seo
        }
        publishedAt
        updatedAt
      }
    }
  }
  ${imageFragment}
  ${seoFragment}
`;
