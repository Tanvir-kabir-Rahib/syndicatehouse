"use client";

import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();

export function RealPdfDocument({
  url,
  page,
  scale,
  onLoad,
}: {
  url: string;
  page: number;
  scale: number;
  onLoad: (pages: number) => void;
}) {
  return (
    <Document file={url} onLoadSuccess={({ numPages }) => onLoad(numPages)} loading={null}>
      <Page className="mx-auto w-fit shadow-2xl" pageNumber={page} scale={scale} />
    </Document>
  );
}
