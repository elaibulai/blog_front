import * as rootParams from 'next/root-params';
import {notFound} from 'next/navigation';
import {getRequestConfig} from 'next-intl/server';
import {hasLocale} from 'next-intl';
import {routing} from './routing';
import requestApi from '@/lib/i18n/request';
import { DictListDocument, DictListQuery } from '@/types/gpl/graphql';
import {query} from "@/lib/utils/apollo"
 
export default getRequestConfig(async ({locale}) => {
  if (!locale) {
    const paramValue = await rootParams.locale();
    if (hasLocale(routing.locales, paramValue)) {
      locale = paramValue;
    } else {
      notFound();
    }
  }

  const resDict = await query({query:DictListDocument,variables:{locale: locale,pagination:{page:1,pageSize:500}}})
  const dict = resDict?.data?.dicts

  const messages = Object.fromEntries(
  (dict ?? []).map((item) => [item?.key, item?.value])
  );

  return {
    locale,
    messages
  };
});