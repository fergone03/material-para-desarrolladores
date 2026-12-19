import { useMemo, useState } from 'react';
import { Button, Card, Container, Form } from 'react-bootstrap';
import { FaExternalLinkAlt } from 'react-icons/fa';
// Copia de ctl/frontend/src/versiones/v4/skills/skills.json sin «notas»; se regenera desde ctl, no a mano.
import datos from '../data/skills-ia.json';

type Tarjeta = { id: string; titulo: string; etiqueta: string; texto: string; url: string; pie: string };

const { categorias, repos, integradas, catalogo } = datos as {
  categorias: Record<string, string>;
  repos: { repo: string; url: string; categoria: string; uso: string; skills: number }[];
  integradas: { nombre: string; categoria: string; repo: string; requisitos: string[] }[];
  catalogo: { nombre: string; descripcion: string; repo: string; archivo: string; prueba: boolean; copias: number }[];
};

const SECCIONES: Record<string, { nombre: string; tarjetas: Tarjeta[] }> = {
  repos: {
    nombre: 'Repositorios',
    tarjetas: repos.map((r) => ({
      id: r.repo, titulo: r.repo, etiqueta: categorias[r.categoria] ?? '', texto: r.uso, url: r.url,
      pie: r.skills ? `${r.skills} SKILL.md` : 'Sin SKILL.md',
    })),
  },
  integradas: {
    nombre: 'Skills integradas',
    tarjetas: integradas.map((s) => ({
      id: s.nombre, titulo: s.nombre, etiqueta: s.categoria, texto: s.requisitos.join('. '), url: s.repo,
      pie: s.repo.replace('https://github.com/', ''),
    })),
  },
  catalogo: {
    nombre: 'Catálogo de skills',
    tarjetas: catalogo.filter((s) => !s.prueba).map((s) => ({
      id: s.repo + s.archivo, titulo: s.nombre, etiqueta: '', texto: s.descripcion,
      url: `https://github.com/${s.repo}/blob/HEAD/${s.archivo}`,
      pie: s.repo + (s.copias > 1 ? ` (${s.copias} copias)` : ''),
    })),
  },
};

const normaliza = (t: string) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const pill = (activo: boolean) => ({
  color: activo ? '#fff' : '#008cba',
  backgroundColor: activo ? '#008cba' : '#fff',
  borderColor: '#008cba',
});

export default function SkillsIA() {
  const [seccion, setSeccion] = useState('repos');
  const [busca, setBusca] = useState('');
  const q = normaliza(busca.trim());

  const lista = useMemo(
    () => SECCIONES[seccion].tarjetas.filter((t) => !q || normaliza(`${t.titulo} ${t.etiqueta} ${t.texto} ${t.pie}`).includes(q)),
    [seccion, q],
  );

  return (
    <Container className="py-4">
      <div className="d-flex flex-wrap gap-2 justify-content-center mb-3">
        {Object.entries(SECCIONES).map(([id, s]) => (
          <Button key={id} className="rounded-pill px-3" style={pill(seccion === id)} aria-pressed={seccion === id} onClick={() => setSeccion(id)}>
            {s.nombre} ({s.tarjetas.length})
          </Button>
        ))}
      </div>
      <div className="d-flex gap-3 align-items-center justify-content-center mb-4">
        <Form.Control type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Buscar por nombre, descripción o repositorio" aria-label="Buscar" style={{ maxWidth: 420 }} />
        <span className="text-muted small" role="status">{lista.length} resultados</span>
      </div>
      <div className="row g-3 g-md-4">
        {lista.map((t) => (
          <div key={t.id} className="col-12 col-md-6">
            <Card className="h-100 shadow-sm">
              <Card.Body className="d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                  <span className="h5 mb-0 text-break">{t.titulo}</span>
                  {t.etiqueta && <span className="badge rounded-pill" style={{ background: '#e6f4f9', color: '#008cba' }}>{t.etiqueta}</span>}
                </div>
                <Card.Text className="text-muted mb-2">{t.texto || 'Sin descripción'}</Card.Text>
                <div className="mt-auto d-flex justify-content-between align-items-center gap-2">
                  <span className="small text-muted text-break">{t.pie}</span>
                  {t.url && (
                    <a href={t.url} target="_blank" rel="noopener noreferrer" className="text-decoration-none text-nowrap" style={{ color: '#008cba' }}>
                      Visitar <FaExternalLinkAlt className="ms-1" />
                    </a>
                  )}
                </div>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>
      {lista.length === 0 && <p className="text-center text-muted py-5">Sin resultados.</p>}
      <p className="text-center text-muted small mt-4">Inventario de trabajo: que algo aparezca aquí no garantiza que funcione ni su licencia.</p>
    </Container>
  );
}
