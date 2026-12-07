import React from 'react';
import Original from '@theme-original/BlogPostItem/Header/Info';
import type OriginalType from '@theme/BlogPostItem/Header/Info';
import type {WrapperProps} from '@docusaurus/types';
import {useBlogPost} from '@docusaurus/theme-common/internal';

type Props = WrapperProps<typeof OriginalType>;

function isWatchColumnPost(permalink: string, source: string): boolean {
  return permalink.includes('/watch/') || source.includes('/watch/');
}

/**
 * Hide the date / reading-time line for the /watch column only.
 * Regular /blog posts keep the default header info.
 */
export default function BlogPostItemHeaderInfoWrapper(
  props: Props,
): JSX.Element | null {
  const {metadata} = useBlogPost();
  if (isWatchColumnPost(metadata.permalink, metadata.source)) {
    return null;
  }
  return <Original {...props} />;
}
