
import { test, expect, Page } from '@playwright/test';

// Fixture: registra una solicitud antes de ejecutar las pruebas
const testAsistencia = test.extend<{
  solicitudRegistrada: Page;
}>({
  solicitudRegistrada: async ({ page }, use) => {
    await page.goto('/');

    await page.getByLabel('Tipo de asistencia').selectOption('grua');
    await page.getByLabel('Placa del vehículo').fill('ABC123');
    await page.getByLabel('Ubicación').fill('Bogotá');

    await page.getByRole('button', {
      name: 'Solicitar asistencia'
    }).click();

    await expect(page.locator('#miAsistencia')).toBeVisible();

    await use(page);
  },
});

// CP-001: Cargar formulario
test('CP-001 - Cargar formulario de asistencia', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Asisya' })).toBeVisible();
  await expect(page.getByLabel('Tipo de asistencia')).toBeVisible();
  await expect(page.getByLabel('Placa del vehículo')).toBeVisible();
  await expect(page.getByLabel('Ubicación')).toBeVisible();
});

// CP-002: Registrar solicitud y entrar a Mi Asistencia
testAsistencia('CP-002 - Acceder a Mi Asistencia', async ({
  solicitudRegistrada
}) => {
  await expect(
    solicitudRegistrada.getByRole('heading', { name: 'Mi Asistencia' })
  ).toBeVisible();

  await expect(
    solicitudRegistrada.locator('#idSolicitud')
  ).not.toBeEmpty();
});

// CP-003: Consultar estado de asistencia
testAsistencia('CP-003 - Visualizar estado de asistencia', async ({
  solicitudRegistrada
}) => {
  await expect(solicitudRegistrada.locator('#estado'))
    .toHaveText('Pendiente');
});

// CP-004: Validar datos del profesional asignado
testAsistencia('CP-004 - Validar datos del profesional', async ({
  solicitudRegistrada
}) => {
  await expect(solicitudRegistrada.locator('#profesional'))
    .toHaveText('Carlos Ramírez');

  await expect(solicitudRegistrada.locator('#identificacion'))
    .toHaveText('123456789');

  await expect(solicitudRegistrada.locator('#vehiculo'))
    .toHaveText('Grúa - ABC123');

  await expect(solicitudRegistrada.locator('#calificacion'))
    .toHaveText('4.8');
});

// CP-005: Actualizar estado de asistencia
testAsistencia('CP-005 - Actualizar estado a En camino', async ({
  solicitudRegistrada
}) => {
  await solicitudRegistrada.getByRole('button', {
    name: 'Actualizar estado'
  }).click();

  await expect(solicitudRegistrada.locator('#estado'))
    .toHaveText('En camino');
});
