import type { Attribute, Schema } from '@strapi/strapi';

export interface LayoutBanner extends Schema.Component {
  collectionName: 'components_layout_banners';
  info: {
    displayName: 'Banner';
    icon: 'picture';
  };
  attributes: {
    background_image: Attribute.Media<
      'images' | 'files' | 'videos' | 'audios',
      true
    >;
    title: Attribute.String;
  };
}

declare module '@strapi/types' {
  export module Shared {
    export interface Components {
      'layout.banner': LayoutBanner;
    }
  }
}
