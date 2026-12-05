import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const postType = defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {
        source: 'title',
      },
    }),
    defineField({
      name: 'author',
      type: 'reference',
      to: {type: 'author'},
    }),
    defineField({
      name: 'mainImage',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
        })
      ]
    }),
    defineField({
      name: 'categories',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: {type: 'category'}})],
    }),
    defineField({
      name: 'publishedAt',
      type: 'datetime',
    }),
    defineField({
      name: 'body',
      type: 'blockContent',
    }),
    defineField({
      name: 'youtubeUrl',
      title: 'Tautan Video YouTube / Shorts (Opsional)',
      description: 'Masukkan link video YouTube atau YouTube Shorts jika ada dokumentasi video kegiatan ini.',
      type: 'url',
    }),
    defineField({
      name: 'tiktokUrl',
      title: 'Tautan Video TikTok (Opsional)',
      description: 'Masukkan link video TikTok jika ada dokumentasi di TikTok.',
      type: 'url',
    }),
    defineField({
      name: 'instagramUrl',
      title: 'Tautan Postingan / Reels Instagram (Opsional)',
      description: 'Masukkan link postingan atau video Reels Instagram jika ada dokumentasi di Instagram.',
      type: 'url',
    }),
    defineField({
      name: 'facebookUrl',
      title: 'Tautan Video / Postingan Facebook (Opsional)',
      description: 'Masukkan link video atau postingan Facebook jika ada dokumentasi di Facebook.',
      type: 'url',
    }),
    defineField({
      name: 'registrationUrl',
      title: 'Tautan Formulir Pendaftaran / CTA Khusus (Opsional)',
      description: 'Isi jika berita ini adalah pengumuman pendaftaran (SPMB/PPDB) dan membutuhkan tombol daftar langsung menuju Google Form.',
      type: 'url',
    }),
    defineField({
      name: 'registrationLabel',
      title: 'Teks Tombol Pendaftaran (Opsional)',
      description: 'Contoh: Daftar Online Sekarang (Default jika kosong: Daftar Online Sekarang)',
      type: 'string',
      hidden: ({ parent }) => !parent?.registrationUrl,
    }),
    defineField({
      name: 'galleryImages',
      title: 'Galeri Foto Dokumentasi Kegiatan (Opsional)',
      description: 'Tambahkan foto-foto kegiatan untuk ditampilkan sebagai carousel/galeri dokumentasi di halaman detail berita.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'caption',
              type: 'string',
              title: 'Keterangan Foto (Caption)',
            }),
            defineField({
              name: 'alt',
              type: 'string',
              title: 'Teks Alternatif (Alt)',
            }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      author: 'author.name',
      media: 'mainImage',
    },
    prepare(selection) {
      const {author} = selection
      return {...selection, subtitle: author && `by ${author}`}
    },
  },
})
