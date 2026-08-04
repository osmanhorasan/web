/**
 * Playground seed — FakeStore ürün listesi + basit sayfalar.
 * Onboarding tetiklenmesin diye en az bir sayfa içerir.
 */
import {
  buildDemoPageContent,
  type ProjectSchema,
} from "@horasan/webmodules";

const PRODUCTS_ENDPOINT_ID = "api-fakestore-products";

export function createPlaygroundProject(): ProjectSchema {
  const now = Date.now();
  return {
    metadata: {
      name: "Demo Proje",
      version: "1.0.0",
      description: "web playground — FakeStore API showcase",
      createdAt: now,
      updatedAt: now,
    },
    pages: [
      {
        id: "page-home",
        name: "anasayfa",
        title: "Ana Sayfa",
        route: "/",
        content: [...buildDemoPageContent(PRODUCTS_ENDPOINT_ID)],
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "page-about",
        name: "hakkinda",
        title: "Hakkında",
        route: "/about",
        content: [
          {
            tag: "h1",
            content: "Hakkında",
            attributes: {
              "data-wm-element-id": "about-h1",
              class: "wm-editor-block",
            },
          },
          {
            tag: "p",
            content:
              "Bu playground @horasan/webmodules editör motorunu sergiler.",
            attributes: {
              "data-wm-element-id": "about-p",
              class: "wm-editor-block",
            },
          },
        ],
        createdAt: now,
        updatedAt: now,
      },
    ],
    api: {
      name: "FakeStore",
      baseUrl: "https://fakestoreapi.com",
      endpoints: [
        {
          id: PRODUCTS_ENDPOINT_ID,
          name: "Products",
          method: "GET",
          path: "/products",
          createdAt: now,
          updatedAt: now,
        },
      ],
    },
    components: [],
    layouts: [],
    assets: [],
    routes: [
      {
        id: "route-home",
        path: "/",
        name: "home",
        page: "page-home",
      },
      {
        id: "route-about",
        path: "/about",
        name: "about",
        page: "page-about",
      },
    ],
    extensions: [],
  } as unknown as ProjectSchema;
}
