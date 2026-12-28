import { PortableText } from '@portabletext/react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

const components = {
  block: {
    normal: ({ children }) => <p className="leading-[1.85]">{children}</p>,
    h2: ({ children }) => (
      <h2 className="font-poppins font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white pt-4">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-poppins font-bold text-xl text-slate-900 dark:text-white pt-2">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-[#a100ff] pl-5 py-1 italic text-slate-800 dark:text-gray-200 bg-white/50 dark:bg-white/[0.03] rounded-r-xl">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc pl-6 space-y-2">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal pl-6 space-y-2">{children}</ol>,
  },
  marks: {
    link: ({ value, children }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#a100ff] dark:text-[#c084fc] underline underline-offset-4 hover:opacity-80"
      >
        {children}
      </a>
    ),
  },
  types: {
    // 1. Tablas (@sanity/table)
    table: ({ value }) => (
      <div className="my-8 overflow-x-auto rounded-2xl border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/[0.02]">
        <table className="w-full text-left text-sm font-gilroy">
          <tbody>
            {value.rows?.map((row, rowIndex) => (
              <tr
                key={row._key || rowIndex}
                className={
                  rowIndex === 0
                    ? 'bg-slate-100/90 dark:bg-white/[0.06] font-poppins font-semibold text-slate-900 dark:text-white'
                    : 'border-t border-slate-200/70 dark:border-white/[0.07]'
                }
              >
                {row.cells?.map((cell, cellIndex) => (
                  <td key={cellIndex} className="px-4 py-3">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),

    // 2. Gráficos Interactivos (chartBlock)
    chartBlock: ({ value }) => (
      <div className="my-8 p-6 rounded-2xl bg-white/80 dark:bg-[#101018]/80 border border-slate-200/80 dark:border-white/10">
        {value.title && (
          <h3 className="font-poppins font-bold text-base text-slate-900 dark:text-white mb-4">
            {value.title}
          </h3>
        )}
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {value.chartType === 'line' ? (
              <LineChart data={value.data || []}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="label" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#101018',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    color: '#fff',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#a100ff"
                  strokeWidth={3}
                  dot={{ fill: '#a100ff', r: 4 }}
                />
              </LineChart>
            ) : (
              <BarChart data={value.data || []}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="label" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#101018',
                    borderColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    color: '#fff',
                  }}
                />
                <Bar dataKey="value" fill="#a100ff" radius={[6, 6, 0, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
    ),
  },
};

export default function ArticleBody({ content }) {
  if (!Array.isArray(content) || content.length === 0) return null;

  // Compatibilidad con artículos viejos de blogPosts.js (array de strings)
  if (typeof content[0] === 'string') {
    return (
      <>
        {content.map((paragraph, index) => (
          <p
            key={index}
            className={
              index === 0
                ? 'text-lg sm:text-[21px] text-slate-900 dark:text-white font-medium leading-[1.7] pb-2 border-b border-slate-200/70 dark:border-white/[0.07]'
                : ''
            }
          >
            {paragraph}
          </p>
        ))}
      </>
    );
  }

  // Artículos nuevos desde Sanity (Portable Text + Tablas + Gráficos)
  return <PortableText value={content} components={components} />;
}