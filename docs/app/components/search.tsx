'use client';
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogOverlay,
  type SharedProps,
} from 'fumadocs-ui/components/dialog/search';
import { useStaticSearch } from 'fumadocs-core/search/client';
import { useI18n } from 'fumadocs-ui/contexts/i18n';
import { withDocsPrerenderPath } from '@/lib/shared';

export default function DefaultSearchDialog(props: SharedProps) {
  const { locale } = useI18n();
  const { search, onSearchChange, data, isLoading } = useStaticSearch({ locale });
  const items = data?.items.map((item) =>
    item.type === 'table'
      ? { ...item, rows: item.rows.map((row) => ({ ...row, url: withDocsPrerenderPath(row.url) })) }
      : { ...item, url: withDocsPrerenderPath(item.url) },
  );

  return (
    <SearchDialog search={search} onSearchChange={onSearchChange} isLoading={isLoading} {...props}>
      <SearchDialogOverlay />
      <SearchDialogContent>
        <SearchDialogHeader>
          <SearchDialogIcon />
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <SearchDialogList items={items ?? null} />
      </SearchDialogContent>
    </SearchDialog>
  );
}
