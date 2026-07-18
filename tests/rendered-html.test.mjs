import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const pageUrl = new URL("../app/page.tsx", import.meta.url);
const layoutUrl = new URL("../app/layout.tsx", import.meta.url);

test("not listesi gerekli dersleri ve dönem seçimini içerir", async () => {
  const page = await readFile(pageUrl, "utf8");
  assert.match(page, /2025 - 2026 Bahar/);
  assert.match(page, /PROGRAMLAMA DİLLERİNE GİRİŞ/);
  assert.match(page, /VERİ YAPILARI VE ALGORİTMALAR/);
  assert.match(page, /MATEMATİK-II/);
  assert.match(page, /Harf Notunun/);
});

test("sayfa Türkçe belge bilgisi taşır", async () => {
  const layout = await readFile(layoutUrl, "utf8");
  assert.match(layout, /lang="tr"/);
  assert.match(layout, /Öğrenci Bilgi Sistemi/);
});
