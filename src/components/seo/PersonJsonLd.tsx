import { getPersonJsonLd } from '../../utils/seo'

export const PersonJsonLd = () => (
  <script type="application/ld+json">
    {JSON.stringify(getPersonJsonLd())}
  </script>
)
