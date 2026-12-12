'use client';

import React from 'react';
import { ExternalLink, PlayCircle } from 'lucide-react';

function resolveEmbedUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  // YouTube
  const ytMatch = trimmed.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{6,})/
  );
  if (ytMatch) {
    return `https://www.youtube.com/embed/${ytMatch[1]}`;
  }

  // Google Drive
  const driveMatch = trimmed.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (driveMatch) {
    return `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
  }

  if (trimmed.startsWith('https://')) {
    return trimmed;
  }
  return null;
}

export function VideoEmbed({ url, title }: { url: string; title: string }) {
  const embedUrl = resolveEmbedUrl(url);

  if (!embedUrl) {
    return (
      <div className="rounded-2xl border border-dashed border-[#d4daf7] bg-[#f4f6ff] p-6 text-center text-sm text-[#5c5787]">
        <PlayCircle className="mx-auto mb-2 text-[#6538e9]" size={28} />
        <p className="font-semibold text-[#211b55]">Bài học đọc hiểu tương tác</p>
        <p className="mt-1 text-xs">
          Giáo viên chưa gắn video cho bài này. Bạn có thể đọc phần kiến thức trọng tâm và ghi chú bên dưới.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#110837] border border-[#e5e8fb] shadow-sm">
        <iframe
          src={embedUrl}
          title={title}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <div className="flex justify-end">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#6538e9] hover:underline"
        >
          <span>Mở video ở tab mới nếu không phát được</span>
          <ExternalLink size={12} />
        </a>
      </div>
    </div>
  );
}
