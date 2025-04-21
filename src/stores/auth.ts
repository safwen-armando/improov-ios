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

interface Token {
  type: string;
  token: string;
}

export interface IAuthStore {
  profile: UserResponseInterface | null;
  user: UserInterface | undefined;
  isAuthenticated: boolean;
  roleName: string | undefined | null;
  setUser: (response: UserResponseInterface) => UserResponseInterface;
  login: (token: Token) => void;
  logout: () => void;
  isOperator: boolean;
  requiresLicense: boolean;
  isContractor: boolean;
}
export const useAuthStore = defineStore('auth', () => {
  // @ts-ignore
  const profile = ref<UserResponseInterface>({});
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
    setProofOfFund: (proofOfFund: File) => {
      profile.value.proof_of_fund = proofOfFund;
    },
    setCertificateOfFormation: (certificateOfFormation: File) => {
      profile.value.certificate_of_formation = certificateOfFormation;
    },
    setOperatingAgreement: (operatingAgreement: File) => {
      profile.value.operating_agreement = operatingAgreement;
    },
    setHomeAddress: (homeAddress: IAddress) => {
      profile.value.home_address = homeAddress;
    },
    setInvestmentRange: (investmentRange: string) => {
      profile.value.investment_range = investmentRange;
    },
    setSignature: (signature: string, contractPaths: string[]) => {
      profile.value.signature = signature;
      profile.value.contract_paths = contractPaths;
    },
    login,
    setProfile: (response: UserResponseInterface): UserResponseInterface => {
      profile.value = response;
      isOperator.value = response.role === 'operator';
      isContractor.value = response.role === 'contractor';
      requiresLicense.value = response.trade?.requires_license === true;

      return response;
    },
    logout
  };
});
