import assert from 'node:assert/strict'
import test from 'node:test'
import { normalizeText, productMatches } from './search.js'

const product = {
  name: 'Tênis Runner',
  category: 'Calçados',
  alt: 'Tênis branco minimalista',
}

test('normalizeText remove acentos e caixa alta', () => {
  assert.equal(normalizeText('  Tênis CALÇADOS '), 'tenis calcados')
})

test('productMatches encontra produto sem acento na busca', () => {
  assert.equal(productMatches(product, 'tenis'), true)
  assert.equal(productMatches(product, 'calcados branco'), true)
  assert.equal(productMatches(product, 'bolsa'), false)
})
