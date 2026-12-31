import { Document, Font, Page, StyleSheet, Text, View, pdf } from "@react-pdf/renderer"
import type { ReferencePerson } from "@/lib/portal/directory"
import { parseLetter } from "@/lib/portal/letter-blocks"
import { site } from "@/lib/site"

Font.registerHyphenationCallback((word) => [word])

const s = StyleSheet.create({
  page: { paddingVertical: 50, paddingHorizontal: 58, fontSize: 10.2, lineHeight: 1.45, fontFamily: "Helvetica", color: "#2e2c3d" },
  name: { fontSize: 15, fontFamily: "Helvetica-Bold", color: "#14131f", marginBottom: 2 },
  title: { fontSize: 20, fontFamily: "Helvetica-Bold", color: "#14131f", lineHeight: 1.2, marginBottom: 4 },
  subject: { fontFamily: "Helvetica-Bold", color: "#14131f" },
  paragraph: { marginBottom: 3 },
  bullet: { flexDirection: "row", marginBottom: 2.5, paddingLeft: 8 },
  muted: { color: "#5f5c75" },
  person: { marginTop: 16 },
})

export function renderLetter(letter: string, lang: "fr" | "en"): Promise<Blob> {
  return pdf(
    <Document title={lang === "en" ? "Cover letter" : "Lettre de motivation"} author={site.fullName} language={lang}>
      <Page size="A4" style={s.page}>
        {parseLetter(letter).map((block, i) => {
          if (block.kind === "gap") return <View key={i} style={{ height: 8 }} />
          if (block.kind === "bullet")
            return (
              <View key={i} style={s.bullet} wrap={false}>
                <Text style={{ width: 10 }}>•</Text>
                <Text style={{ flex: 1 }}>{block.text}</Text>
              </View>
            )
          const style = block.kind === "name" ? s.name : block.kind === "subject" ? s.subject : block.kind === "paragraph" ? s.paragraph : undefined
          return (
            <Text key={i} style={style}>
              {block.text}
            </Text>
          )
        })}
      </Page>
    </Document>,
  ).toBlob()
}

export function renderReferences(refs: ReferencePerson[], lang: "fr" | "en"): Promise<Blob> {
  const title = lang === "en" ? "Professional references" : "Références professionnelles"
  return pdf(
    <Document title={title} author={site.fullName} language={lang}>
      <Page size="A4" style={s.page}>
        <Text style={s.title}>{title}</Text>
        <Text style={s.muted}>{site.fullName}</Text>
        {refs.map((r) => (
          <View key={r.id} style={s.person} wrap={false}>
            <Text style={s.subject}>{r.name}</Text>
            <Text>{`${r.role}, ${r.organization}`}</Text>
            {lang === "fr" && <Text>{`Lien professionnel : ${r.relationship}`}</Text>}
            <Text style={s.muted}>{r.cvContact}</Text>
          </View>
        ))}
      </Page>
    </Document>,
  ).toBlob()
}
