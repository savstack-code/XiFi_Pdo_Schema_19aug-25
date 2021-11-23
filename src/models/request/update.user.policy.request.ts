export default interface UpdateUserPolicyRequest {
  pdoaId: string;
  userName: string;
  userId: string;
  planId?: string;
  planType?: string;
  time?: string;
  bandwidth: string;
  mobileNumber: string;
}
