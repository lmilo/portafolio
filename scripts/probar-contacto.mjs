// Prueba el endpoint /api/contacto de un servidor ya levantado.
// Uso: node scripts/probar-contacto.mjs <url-base> <esperado: configurado|sin-configurar>
// Cada petición cuenta para el límite de 5 por IP cada 15 minutos, así que
// reinicia el servidor entre corridas.
const [base = 'http://localhost:3220', modo = 'configurado'] = process.argv.slice(2)
const valido = { nombre: 'Prueba Local', correo: 'visitante@example.test', asunto: 'proyecto', mensaje: 'Mensaje de prueba con más de veinte caracteres.' }
const post = async (cuerpo) => (await fetch(`${base}/api/contacto`, {
  method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(cuerpo)
})).status

const casos = modo === 'sin-configurar'
  ? [['válido sin SMTP → 503', valido, 503], ['vacío → 400', {}, 400], ['trampa → 200', { ...valido, web: 'spam' }, 200]]
  : [['válido → 200', valido, 200], ['inválido → 400', { ...valido, correo: 'mal' }, 400], ['vacío → 400', {}, 400],
     ['trampa → 200', { ...valido, web: 'spam' }, 200], ['válido → 200', valido, 200], ['sexto → 429', valido, 429]]

let fallos = 0
for (const [nombre, cuerpo, esperado] of casos) {
  const real = await post(cuerpo)
  if (real !== esperado) fallos++
  console.log(`${real === esperado ? 'ok   ' : 'FALLA'} ${nombre} (recibido ${real})`)
}
process.exit(fallos ? 1 : 0)
