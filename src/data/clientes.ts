export interface Cliente {
  id: string;
  nombre: string;
  logo: string;
  width: number;
  height: number;
  placeholder: boolean;
}

// Sustituye estos ejemplos por clientes reales con autorización para usar su marca.
export const clientes: readonly Cliente[] = Array.from({ length: 6 }, (_, index) => ({
  id: `cliente-${index + 1}`,
  nombre: `Empresa de muestra ${String(index + 1).padStart(2, '0')}`,
  logo: `/clientes/cliente-${index + 1}.svg`,
  width: 200,
  height: 64,
  placeholder: true,
}));
