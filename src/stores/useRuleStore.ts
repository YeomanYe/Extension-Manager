import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { DomainRule, ScheduleRule, Rule } from '../types';
import { STORAGE_KEYS } from '../constants';
import { generateId } from '../utils';

export interface RuleStore {
  domainRules: DomainRule[];
  scheduleRules: ScheduleRule[];
  isLoading: boolean;
  error: string | null;

  // Domain Rules
  addDomainRule: (rule: Omit<DomainRule, 'id' | 'createdAt' | 'updatedAt'>) => DomainRule;
  updateDomainRule: (id: string, updates: Partial<DomainRule>) => void;
  deleteDomainRule: (id: string) => void;
  toggleDomainRule: (id: string, enabled: boolean) => void;

  // Schedule Rules
  addScheduleRule: (rule: Omit<ScheduleRule, 'id' | 'createdAt' | 'updatedAt'>) => ScheduleRule;
  updateScheduleRule: (id: string, updates: Partial<ScheduleRule>) => void;
  deleteScheduleRule: (id: string) => void;
  toggleScheduleRule: (id: string, enabled: boolean) => void;

  // Combined operations
  getAllRules: () => Rule[];
  toggleRule: (id: string, enabled: boolean, type: 'domain' | 'schedule') => void;
  deleteRule: (id: string, type: 'domain' | 'schedule') => void;
}

export const useRuleStore = create<RuleStore>()(
  persist(
    (set, get) => ({
      domainRules: [],
      scheduleRules: [],
      isLoading: false,
      error: null,

      // Domain Rules
      addDomainRule: (ruleData) => {
        const now = Date.now();
        const rule: DomainRule = {
          ...ruleData,
          id: generateId('domain_'),
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({
          domainRules: [...state.domainRules, rule],
        }));
        return rule;
      },

      updateDomainRule: (id, updates) => {
        set((state) => ({
          domainRules: state.domainRules.map((rule) =>
            rule.id === id
              ? { ...rule, ...updates, updatedAt: Date.now() }
              : rule
          ),
        }));
      },

      deleteDomainRule: (id) => {
        set((state) => ({
          domainRules: state.domainRules.filter((rule) => rule.id !== id),
        }));
      },

      toggleDomainRule: (id, enabled) => {
        set((state) => ({
          domainRules: state.domainRules.map((rule) =>
            rule.id === id
              ? { ...rule, enabled, updatedAt: Date.now() }
              : rule
          ),
        }));
      },

      // Schedule Rules
      addScheduleRule: (ruleData) => {
        const now = Date.now();
        const rule: ScheduleRule = {
          ...ruleData,
          id: generateId('schedule_'),
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({
          scheduleRules: [...state.scheduleRules, rule],
        }));
        return rule;
      },

      updateScheduleRule: (id, updates) => {
        set((state) => ({
          scheduleRules: state.scheduleRules.map((rule) =>
            rule.id === id
              ? { ...rule, ...updates, updatedAt: Date.now() }
              : rule
          ),
        }));
      },

      deleteScheduleRule: (id) => {
        set((state) => ({
          scheduleRules: state.scheduleRules.filter((rule) => rule.id !== id),
        }));
      },

      toggleScheduleRule: (id, enabled) => {
        set((state) => ({
          scheduleRules: state.scheduleRules.map((rule) =>
            rule.id === id
              ? { ...rule, enabled, updatedAt: Date.now() }
              : rule
          ),
        }));
      },

      // Combined
      getAllRules: () => {
        const state = get();
        return [...state.domainRules, ...state.scheduleRules] as Rule[];
      },

      toggleRule: (id, enabled, type) => {
        if (type === 'domain') {
          get().toggleDomainRule(id, enabled);
        } else {
          get().toggleScheduleRule(id, enabled);
        }
      },

      deleteRule: (id, type) => {
        if (type === 'domain') {
          get().deleteDomainRule(id);
        } else {
          get().deleteScheduleRule(id);
        }
      },
    }),
    {
      name: STORAGE_KEYS.DOMAIN_RULES,
      partialize: (state) => ({
        domainRules: state.domainRules,
        scheduleRules: state.scheduleRules,
      }),
    }
  )
);

// Selectors
export const useDomainRules = () => useRuleStore((state) => state.domainRules);
export const useScheduleRules = () => useRuleStore((state) => state.scheduleRules);
export const useAllRules = () => useRuleStore((state) => state.getAllRules());
export const useEnabledDomainRules = () =>
  useRuleStore((state) => state.domainRules.filter((r) => r.enabled));
export const useEnabledScheduleRules = () =>
  useRuleStore((state) => state.scheduleRules.filter((r) => r.enabled));
