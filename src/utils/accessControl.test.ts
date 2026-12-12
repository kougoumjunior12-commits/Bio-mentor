import test from 'node:test';
import assert from 'node:assert/strict';
import { getOrderedChaptersInCategory } from '../data/curriculum';
import {
  ADMIN_EMAIL,
  buildWhatsAppPaymentUrl,
  formatTierLabel,
  FREE_AI_DAILY_LIMIT,
  FREE_COURSES_LIMIT,
  getRemainingDailyAiQuestions,
  hasUnlimitedAccess,
  hasVipAccess,
  isAdminEmail,
  isChapterLocked,
  isValidUnlockCode,
  normalizeEmail,
  normalizeUnlockCode,
  resolveTierFromUnlockCode,
} from './accessControl';

test('all 6 WhatsApp unlock codes BIOMENTOR-01..05 and ROI-2026 resolve to premium', () => {
  const expectedCodes = [
    'BIOMENTOR-01',
    'BIOMENTOR-02',
    'BIOMENTOR-03',
    'BIOMENTOR-04',
    'BIOMENTOR-05',
    'ROI-2026',
  ];
  for (const code of expectedCodes) {
    assert.equal(resolveTierFromUnlockCode(code), 'premium');
    assert.equal(resolveTierFromUnlockCode(`  ${code.toLowerCase()}  `), 'premium');
    assert.equal(isValidUnlockCode(code), true);
  }
  assert.equal(normalizeUnlockCode('  biomentor-04 '), 'BIOMENTOR-04');
  assert.equal(resolveTierFromUnlockCode('BIOMENTOR-06'), null);
  assert.equal(resolveTierFromUnlockCode('INVALID'), null);
});

test('isAdminEmail only matches kougoumjunior12@gmail.com case-insensitively', () => {
  assert.equal(ADMIN_EMAIL, 'kougoumjunior12@gmail.com');
  assert.equal(isAdminEmail('Kougoumjunior12@gmail.com'), true);
  assert.equal(isAdminEmail('  kougoumjunior12@gmail.com '), true);
  assert.equal(isAdminEmail('other@gmail.com'), false);
  assert.equal(normalizeEmail('Client@Test.COM '), 'client@test.com');
});

test('gratuit users get first 3 courses unlocked and subsequent courses locked across levels', () => {
  for (const cat of ['lycee', 'licence', 'master', 'doctorat'] as const) {
    const chapters = getOrderedChaptersInCategory(cat);
    assert.ok(chapters.length > FREE_COURSES_LIMIT);

    for (let i = 0; i < chapters.length; i += 1) {
      const ch = chapters[i];
      assert.equal(
        isChapterLocked({ ...ch, role: 'user', tier: 'gratuit' }),
        i >= FREE_COURSES_LIMIT
      );
      assert.equal(isChapterLocked({ ...ch, role: 'user', tier: 'premium' }), false);
      assert.equal(isChapterLocked({ ...ch, role: 'admin', tier: 'gratuit' }), false);
    }
  }
});

test('daily AI quota enforces 5/day for gratuit and unlimited for premium/vip/admin', () => {
  assert.equal(FREE_AI_DAILY_LIMIT, 5);
  assert.equal(getRemainingDailyAiQuestions({ role: 'guest', tier: 'gratuit', usedToday: 0 }), 5);
  assert.equal(getRemainingDailyAiQuestions({ role: 'user', tier: 'gratuit', usedToday: 3 }), 2);
  assert.equal(getRemainingDailyAiQuestions({ role: 'user', tier: 'gratuit', usedToday: 7 }), 0);
  assert.equal(getRemainingDailyAiQuestions({ role: 'user', tier: 'premium', usedToday: 100 }), null);
  assert.equal(getRemainingDailyAiQuestions({ role: 'admin', tier: 'gratuit', usedToday: 100 }), null);
});

test('tier privileges, labels, and WhatsApp URLs work cleanly', () => {
  assert.equal(hasUnlimitedAccess('user', 'gratuit'), false);
  assert.equal(hasUnlimitedAccess('user', 'premium'), true);
  assert.equal(hasVipAccess('user', 'premium'), false);
  assert.equal(hasVipAccess('user', 'vip'), true);
  assert.equal(hasVipAccess('admin', 'gratuit'), true);
  assert.equal(formatTierLabel('admin', 'gratuit'), 'Admin Propriétaire');
  assert.equal(formatTierLabel('user', 'premium'), 'Premium');

  const url = buildWhatsAppPaymentUrl('premium');
  assert.ok(url.startsWith('https://wa.me/212786698573?text='));
  assert.ok(decodeURIComponent(url).includes('Bonjour, je veux passer Premium BioMentor'));
});
