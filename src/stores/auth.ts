import { defineStore } from 'pinia';
import {
  type BusinessInterface,
  type ExperienceInterface,
  type UserInterface,
  type UserResponseInterface
} from '@/models/user';
import { computed, ref } from 'vue';
import type { IAddress } from '@/models/address';
import type { TradeInterface } from '@/models/trade';
import type { TempFile } from '@/models/file.ts';

interface Token {
  type: string;
  token: string;
}

export interface IAuthStore {
  profile: UserResponseInterface | null;
  user: UserInterface | undefined;
  isAuthenticated: boolean;
  roleName: string | undefined | null;
  domainId?: string | null;
  setUser: (response: UserResponseInterface) => UserResponseInterface;
  login: (token: Token) => void;
  logout: () => void;
  isOperator: boolean;
  requiresLicense: boolean;
  isContractor: boolean;
}

export const useAuthStore = defineStore('auth', () => {
  // @ts-ignore
  const profile = ref<UserResponseInterface>({ uploads: {}, banks: [] });
  const user = computed<UserInterface | undefined>(() => profile.value?.user);
  const isAuthenticated = computed<boolean>(() => {
    return user.value !== undefined && user.value.id !== undefined;
  });
  const roleName = computed<string | undefined | null>(() => profile.value?.role);
  const isOperator = ref<boolean>(false);
  const isContractor = ref<boolean>(false);
  const requiresLicense = ref<boolean>(false);

  function login(token: Token): void {
    //@todo: fix port cookie issue.
    localStorage.setItem('auth-token', `${token.type} ${token.token}`);
    document.location.href = '/';
  }

  function logout(): void {
    localStorage.removeItem('auth-token');
    document.location.href = '/getting-started';
  }

  return {
    profile,
    user,
    isAuthenticated,
    isOperator,
    isContractor,
    requiresLicense,
    roleName,
    setUser: (user: UserInterface) => {
      profile.value.user = user;
    },
    setRole: (role: string) => {
      profile.value.role = role;
    },
    setTrade: (trade: TradeInterface) => {
      profile.value.trade = trade;
    },
    setBusiness: (business: BusinessInterface) => {
      profile.value.business = business;
    },
    setExperience: (experience: ExperienceInterface) => {
      profile.value.experience = experience;
    },
    setHomeAddress: (homeAddress: IAddress) => {
      profile.value.home_address = homeAddress;
    },
    setMailingAddress: (mailingAddress: IAddress) => {
      profile.value.mailing_address = mailingAddress;
    },
    setUpload: (name: string, files: TempFile | TempFile[]) => {
      profile.value.uploads![name] = files;
    },
    setInvestmentRange: (investmentRange: string) => {
      profile.value.investment_range = investmentRange;
    },
    setSignature: (signature: string | null) => {
      profile.value.signature = signature;
    },
    setInitial: (initial: string | null) => {
      profile.value.initial = initial;
    },
    setInitialWithNoTimeStamp: (initialWithNoTimeStamp: string | null) => {
      profile.value.initialWithNoTimeStamp = initialWithNoTimeStamp;
    },
    setSignatureWithNoTimeStamp: (signatureWithNoTimeStamp: string) => {
      profile.value.signatureWithNoTimeStamp = signatureWithNoTimeStamp;
    },
    setDomainId: (domainId: number) => {
      profile.value.domain_id = domainId;
    },
    login,
    setProfile: (response: UserResponseInterface): UserResponseInterface => {
      profile.value = response;
      isOperator.value = response.role === 'operator';
      isContractor.value = response.role === 'contractor';
      requiresLicense.value = response.trade?.requires_license === true;

      return response;
    },
    setBanks: (banks: unknown[]) => {
      profile.value.banks = [...banks];
    },
    logout
  };
});
