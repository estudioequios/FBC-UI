# SKILL: wizard-flow

> ACTIVAR cuando: desarrollando cualquier componente de /brand/[id]/wizard/

## Wizard Steps (orden exacto)
El wizard tiene 10 pasos con IDs exactos:
`brief`, `style`, `colors`, `typography`, `logo`, `voice`, `tagline`, `guidelines`, `preview`, `export`

## Reglas de Navegacion
- El usuario SOLO puede avanzar si el paso actual esta `completed=true` en Zustand store.
- El usuario SIEMPRE puede retroceder (sin validacion).
- Si accede por URL directa a un paso no completado, redirigir a `currentStep`.
- El auto-save corre cada 5s si `isDirty=true` en el store.

## Preview y Progreso
- El `BrandPreviewPanel` se actualiza en tiempo real (no espera guardado).
- La barra de progreso = (pasos completados de brief a guidelines) / 8 * 100.
- Los pasos `preview` y `export` NO cuentan para el progreso (son el destino).

## Store (Zustand)
- `src/store/wizard.ts` contiene el estado global.
- Cada paso tiene: `{ completed, data, isDirty }`.
- `setStepData()` marca `isDirty=true`.
- `markCompleted()` marca `completed=true`.
- `markClean()` se llama despues de guardar exitosamente en la API.

## Auto-Save
- En `WizardLayout`, un `useEffect` con intervalo de 5s revisa `isDirty` en cada step.
- Si hay cambios: `PATCH /brands/:id/steps/:stepKey` con `{ data, completed }`.
- Despues de save exitoso: `markClean(step)`.
