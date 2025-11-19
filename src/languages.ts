import type { LocalizationConfig } from 'payload'

export const languages: LocalizationConfig = {
  locales: [
    {
      code: 'en',
      label: 'Global',
    },
    {
      code: 'en-IE',
      label: 'Ireland',
    },
    {
      code: 'en-IN',
      label: 'India',
    },
    {
      code: 'nl-NL',
      label: 'Netherlands',
      fallbackLocale: 'nl-NL',
    },
    {
      code: 'en-CA',
      label: 'Canada',
    },
    {
      code: 'en-US',
      label: 'USA',
    },
    {
      code: 'es-PE',
      label: 'Peru',
      fallbackLocale: 'es-PE',
    },
    {
      code: 'zh-CN',
      label: 'China',
      fallbackLocale: 'zh-CN',
    },
    {
      code: 'en-SG',
      label: 'Singapore',
    },
    {
      code: 'en-AE',
      label: 'United Arab Emirates',
    },
  ],
  fallback: true,
  defaultLocale: 'en',
  defaultLocalePublishOption: 'active',
}
