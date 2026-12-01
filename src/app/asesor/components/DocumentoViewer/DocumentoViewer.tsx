"use client";

import { useEffect, useState, useRef } from "react";
import {
  X,
  ZoomIn,
  ZoomOut,
  ExternalLink,
  RotateCcw,
  FileText,
} from "lucide-react";

import s from "./documento-viewer.module.scss";

export type DocumentoVista = {
  titulo: string;
  url: string;
  tipo: "imagen" | "pdf";
};

export default function DocumentoViewer({
  documento,
  onClose,
}: {
  documento: DocumentoVista;
  onClose: () => void;
}) {
  const [zoom, setZoom] = useState(100);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();

    return () => {
      element?.close();
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className={s.dialog}
      aria-label={documento.titulo}
      onCancel={e => {
        e.preventDefault();
        onClose();
      }}
    >
      <header className={s.header}>
        <div className={s.title}>
          <FileText size={20} />
          <strong>{documento.titulo}</strong>
        </div>

        <button
          type="button"
          aria-label="Cerrar documento"
          onClick={onClose}
        >
          <X size={22} />
        </button>
      </header>

      <div className={s.toolbar}>
        {documento.tipo === "imagen" && (
          <>
            <button
              type="button"
              aria-label="Reducir zoom"
              disabled={zoom <= 50}
              onClick={() =>
                setZoom(v => Math.max(50, v - 25))
              }
            >
              <ZoomOut size={18} />
            </button>

            <span>{zoom}%</span>

            <button
              type="button"
              aria-label="Aumentar zoom"
              disabled={zoom >= 300}
              onClick={() =>
                setZoom(v => Math.min(300, v + 25))
              }
            >
              <ZoomIn size={18} />
            </button>

            <button
              type="button"
              aria-label="Restablecer zoom"
              onClick={() => setZoom(100)}
            >
              <RotateCcw size={16} />
            </button>
          </>
        )}

        <a
          href={documento.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalLink size={16} />
          Abrir documento
        </a>
      </div>

      <div className={s.content}>
        {documento.tipo === "pdf" ? (
          <iframe
            src={documento.url}
            title={documento.titulo}
            className={s.pdf}
          />
        ) : (
          <div className={s.imageContainer}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={documento.url}
              alt={documento.titulo}
              style={{ width: `${zoom}%` }}
            />
          </div>
        )}
      </div>

      <footer className={s.footer}>
        Entorno de demostración
      </footer>
    </dialog>
  );
}
