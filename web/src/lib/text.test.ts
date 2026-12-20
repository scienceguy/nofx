import { expect, it } from 'vitest'
import { stripLeadingIcons } from './text'

it('leaves ordinary English titles untouched', () => {
  expect(stripLeadingIcons('Trading risk')).toBe('Trading risk')
})

it('leaves digit titles untouched', () => {
  expect(stripLeadingIcons('2026 outlook')).toBe('2026 outlook')
})

it('leaves Chinese titles untouched', () => {
  expect(stripLeadingIcons('交易风险')).toBe('交易风险')
})

it('strips a plain astral-plane emoji', () => {
  expect(stripLeadingIcons('🚀 Launch')).toBe('Launch')
})

it('strips an emoji with a variation selector', () => {
  expect(stripLeadingIcons('⚠️ Warning')).toBe('Warning')
})

it('strips a ZWJ emoji sequence', () => {
  expect(stripLeadingIcons('👨‍👩‍👧 Family')).toBe('Family')
})

it('strips a flag emoji sequence whole', () => {
  expect(stripLeadingIcons('🏳️‍🌈')).toBe('')
})

it('strips a keycap emoji whole', () => {
  expect(stripLeadingIcons('1️⃣')).toBe('')
})

it('strips a text symbol with variation selector whole', () => {
  expect(stripLeadingIcons('©️')).toBe('')
})

it('strips a heart with variation selector whole', () => {
  expect(stripLeadingIcons('❤️')).toBe('')
})
