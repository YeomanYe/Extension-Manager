import { describe, it, expect, beforeEach } from 'vitest';
import { useRuleStore } from '../useRuleStore';

describe('useRuleStore', () => {
  beforeEach(() => {
    useRuleStore.setState({
      domainRules: [],
      scheduleRules: [],
      isLoading: false,
      error: null,
    });
  });

  describe('Unit Tests', () => {
    it('normal: should have empty initial state', () => {
      const { domainRules, scheduleRules, isLoading, error } = useRuleStore.getState();
      expect(domainRules).toEqual([]);
      expect(scheduleRules).toEqual([]);
      expect(isLoading).toBe(false);
      expect(error).toBeNull();
    });

    // Domain Rules Tests
    it('normal: should add domain rule', () => {
      const rule = useRuleStore.getState().addDomainRule({
        name: 'Test Domain Rule',
        patterns: ['*.example.com'],
        action: 'enable',
        priority: 1,
        enabled: true,
        type: 'domain',
      });

      expect(rule).toHaveProperty('id');
      expect(rule.name).toBe('Test Domain Rule');
      expect(useRuleStore.getState().domainRules).toHaveLength(1);
    });

    it('normal: should update domain rule', () => {
      const rule = useRuleStore.getState().addDomainRule({
        name: 'Test Rule',
        patterns: ['*.example.com'],
        action: 'enable',
        priority: 1,
        enabled: true,
        type: 'domain',
      });

      useRuleStore.getState().updateDomainRule(rule.id, { name: 'Updated Rule' });
      expect(useRuleStore.getState().domainRules[0].name).toBe('Updated Rule');
    });

    it('normal: should delete domain rule', () => {
      const rule = useRuleStore.getState().addDomainRule({
        name: 'Test Rule',
        patterns: ['*.example.com'],
        action: 'enable',
        priority: 1,
        enabled: true,
        type: 'domain',
      });

      useRuleStore.getState().deleteDomainRule(rule.id);
      expect(useRuleStore.getState().domainRules).toHaveLength(0);
    });

    it('normal: should toggle domain rule', () => {
      const rule = useRuleStore.getState().addDomainRule({
        name: 'Test Rule',
        patterns: ['*.example.com'],
        action: 'enable',
        priority: 1,
        enabled: true,
        type: 'domain',
      });

      useRuleStore.getState().toggleDomainRule(rule.id, false);
      expect(useRuleStore.getState().domainRules[0].enabled).toBe(false);

      useRuleStore.getState().toggleDomainRule(rule.id, true);
      expect(useRuleStore.getState().domainRules[0].enabled).toBe(true);
    });

    // Schedule Rules Tests
    it('normal: should add schedule rule', () => {
      const rule = useRuleStore.getState().addScheduleRule({
        name: 'Test Schedule Rule',
        repeatDays: [1, 2, 3],
        action: 'disable',
        enabled: true,
        type: 'schedule',
      });

      expect(rule).toHaveProperty('id');
      expect(rule.name).toBe('Test Schedule Rule');
      expect(useRuleStore.getState().scheduleRules).toHaveLength(1);
    });

    it('normal: should update schedule rule', () => {
      const rule = useRuleStore.getState().addScheduleRule({
        name: 'Test Rule',
        repeatDays: [1],
        action: 'enable',
        enabled: true,
        type: 'schedule',
      });

      useRuleStore.getState().updateScheduleRule(rule.id, { name: 'Updated Rule' });
      expect(useRuleStore.getState().scheduleRules[0].name).toBe('Updated Rule');
    });

    it('normal: should delete schedule rule', () => {
      const rule = useRuleStore.getState().addScheduleRule({
        name: 'Test Rule',
        repeatDays: [1],
        action: 'enable',
        enabled: true,
        type: 'schedule',
      });

      useRuleStore.getState().deleteScheduleRule(rule.id);
      expect(useRuleStore.getState().scheduleRules).toHaveLength(0);
    });

    it('normal: should toggle schedule rule', () => {
      const rule = useRuleStore.getState().addScheduleRule({
        name: 'Test Rule',
        repeatDays: [1],
        action: 'enable',
        enabled: true,
        type: 'schedule',
      });

      useRuleStore.getState().toggleScheduleRule(rule.id, false);
      expect(useRuleStore.getState().scheduleRules[0].enabled).toBe(false);
    });

    // Combined Operations Tests
    it('normal: should get all rules', () => {
      useRuleStore.getState().addDomainRule({
        name: 'Domain Rule',
        patterns: ['*.example.com'],
        action: 'enable',
        priority: 1,
        enabled: true,
        type: 'domain',
      });

      useRuleStore.getState().addScheduleRule({
        name: 'Schedule Rule',
        repeatDays: [1],
        action: 'disable',
        enabled: true,
        type: 'schedule',
      });

      const allRules = useRuleStore.getState().getAllRules();
      expect(allRules).toHaveLength(2);
    });

    it('normal: should toggle rule by type', () => {
      const domainRule = useRuleStore.getState().addDomainRule({
        name: 'Domain Rule',
        patterns: ['*.example.com'],
        action: 'enable',
        priority: 1,
        enabled: true,
        type: 'domain',
      });

      useRuleStore.getState().toggleRule(domainRule.id, false, 'domain');
      expect(useRuleStore.getState().domainRules[0].enabled).toBe(false);
    });

    it('normal: should delete rule by type', () => {
      const domainRule = useRuleStore.getState().addDomainRule({
        name: 'Domain Rule',
        patterns: ['*.example.com'],
        action: 'enable',
        priority: 1,
        enabled: true,
        type: 'domain',
      });

      useRuleStore.getState().deleteRule(domainRule.id, 'domain');
      expect(useRuleStore.getState().domainRules).toHaveLength(0);
    });
  });
});
