import { defineField, defineType } from 'sanity'

export const spmbSettingsType = defineType({
  name: 'spmbSettings',
  title: 'Pengaturan SPMB / Pendaftaran',
  type: 'document',
  fields: [
    defineField({
      name: 'isOpen',
      title: 'Status Pendaftaran Sedang Dibuka',
      type: 'boolean',
      description: 'Aktifkan jika periode pendaftaran (SPMB/PPDB) sedang berlangsung. Jika dimatikan, poster & tombol formulir online disembunyikan sementara.',
      initialValue: true,
      options: {
        layout: 'switch',
      },
    }),
    defineField({
      name: 'showPopup',
      title: 'Tampilkan Pop-Up Poster di Beranda',
      type: 'boolean',
      description: 'Aktifkan agar pengunjung baru langsung melihat pop-up poster SPMB (muncul 1 kali per kunjungan) beserta tombol daftar.',
      initialValue: true,
      options: {
        layout: 'switch',
      },
      hidden: ({ parent }) => !parent?.isOpen,
    }),
    defineField({
      name: 'academicYear',
      title: 'Tahun Ajaran',
      type: 'string',
      description: 'Contoh: 2027/2028',
      initialValue: '2027/2028',
    }),
    defineField({
      name: 'waveLabel',
      title: 'Nama Gelombang / Badge',
      type: 'string',
      description: 'Contoh: Gelombang I, Gelombang II, atau Pendaftaran Dibuka',
      initialValue: 'Gelombang I',
    }),
    defineField({
      name: 'periodText',
      title: 'Teks Periode Pendaftaran',
      type: 'string',
      description: 'Contoh: Desember 2026 – Februari 2027',
      initialValue: 'Desember 2026 – Februari 2027',
    }),
    defineField({
      name: 'autoSchedule',
      title: 'Otomatis Tutup Sesuai Tanggal Periode',
      type: 'boolean',
      description: 'Jika diaktifkan, poster & pop-up hanya tampil otomatis di antara Tanggal Mulai dan Tanggal Berakhir di bawah.',
      initialValue: false,
      options: {
        layout: 'switch',
      },
    }),
    defineField({
      name: 'startDate',
      title: 'Tanggal Mulai Periode',
      type: 'date',
      description: 'Tanggal mulai pendaftaran dibuka (Format: YYYY-MM-DD)',
    }),
    defineField({
      name: 'endDate',
      title: 'Tanggal Berakhir Periode',
      type: 'date',
      description: 'Tanggal berakhirnya periode pendaftaran (Format: YYYY-MM-DD)',
    }),
    defineField({
      name: 'posterImage',
      title: 'Poster / Flyer Pendaftaran (SPMB)',
      type: 'image',
      description: 'Unggah poster resmi SPMB. Poster akan muncul pada Pop-Up Beranda dan Seksi Pendaftaran (#daftar-ppdb) serta terhubung langsung ke link formulir.',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          title: 'Teks Alternatif Poster',
          type: 'string',
        }),
      ],
    }),
    defineField({
      name: 'registrationUrl',
      title: 'Link Formulir Pendaftaran (Google Form)',
      type: 'url',
      description: 'Masukkan tautan formulir pendaftaran online (contoh: https://forms.gle/...). Poster dan tombol CTA pendaftaran akan diarahkan ke link ini.',
    }),
    defineField({
      name: 'ctaLabel',
      title: 'Teks Tombol Daftar Utama',
      type: 'string',
      description: 'Teks pada tombol utama menuju formulir pendaftaran (Default: Daftar Online Sekarang)',
      initialValue: 'Daftar Online Sekarang',
    }),
    defineField({
      name: 'headline',
      title: 'Judul Seksi Pendaftaran (Beranda)',
      type: 'string',
      description: 'Judul besar pada banner pendaftaran di bagian bawah Beranda.',
      initialValue: 'Dibuka SPMB PAUD Hidayah Tahun Ajaran 2027–2028',
    }),
    defineField({
      name: 'description',
      title: 'Deskripsi Singkat Seksi Pendaftaran',
      type: 'text',
      rows: 3,
      initialValue: 'Mari menjadi bagian dari keluarga besar PAUD Hidayah (TPA - KB - RA). Bersama Ayah dan Bunda, kami siapkan generasi sholeh, cerdas, ceria, dan mandiri sejak dini.',
    }),
  ],
  preview: {
    select: {
      waveLabel: 'waveLabel',
      academicYear: 'academicYear',
      isOpen: 'isOpen',
      media: 'posterImage',
    },
    prepare({ waveLabel, academicYear, isOpen, media }) {
      return {
        title: `SPMB ${waveLabel || ''} TA ${academicYear || ''}`.trim(),
        subtitle: isOpen ? '🟢 Pendaftaran Dibuka' : '🔴 Pendaftaran Ditutup',
        media,
      }
    },
  },
})
