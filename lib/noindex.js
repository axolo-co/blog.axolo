// Posts kept online but asked out of Google's index (changelogs, thin articles).
// CommonJS so both Next pages and scripts/generate-sitemap.js can use it.
const NOINDEX_TAGS = ["changelog", "product update"]

const isNoindexPost = ({ noindex, tags } = {}) =>
  noindex === true || (tags || []).some((tag) => NOINDEX_TAGS.includes(String(tag).toLowerCase()))

module.exports = { isNoindexPost }
