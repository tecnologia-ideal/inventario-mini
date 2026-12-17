# Análisis: conteo físico contra teórico (mini proyecto)

Mini proyecto para probar la metodología de desarrollo. Sale de la idea de una app para tomar inventario físico en negocios que usan Microsip.

## Problema
La toma física de inventario es lenta: se imprime un reporte de artículos, se cuenta en papel y después se compara a mano contra el sistema.

## Objetivo principal
Capturar el conteo con un lector de código de barras (que escribe como teclado) y ver al instante la diferencia contra el inventario teórico. [DUDA] Cifra de éxito: cuánto tiempo toma hoy la comparación.

## Dentro del alcance
- Importar un CSV con las existencias teóricas.
- Capturar el conteo físico (código y cantidad).
- Tabla de diferencias entre físico y teórico.
- Exportar las diferencias a un archivo.
- Usuarios y empresas con datos separados.

## Fuera del alcance
- Conexión directa a Microsip.
- Cámara del celular como lector.
- Modo sin internet.
- Cobros y suscripciones.

## Usuarios
- Contador: cuenta y captura.
- Supervisor: revisa diferencias y exporta.
- Administrador de la empresa: gestiona usuarios.

## Riesgos
- Alto: datos de varias empresas deben estar separados.
- Medio: los archivos de existencias pueden tener formatos distintos.

## Dudas abiertas
- [DUDA] ¿El contador ve la cantidad teórica mientras cuenta, o el conteo es ciego? (tarea 3)
- [DUDA] Formato real del reporte de existencias de Microsip.

## Tareas
1. Importar CSV de existencias teóricas (medio)
2. Pantalla de conteo (medio)
3. Tabla de diferencias (medio)
4. Exportar diferencias (bajo)
5. Usuarios y empresas con datos separados (alto)
6. Cambio de texto o título (bajo)
