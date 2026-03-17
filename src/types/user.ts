export type UserStatus = 'active' | 'pending' | 'banned' | 'rejected';

export type IUserTableFilters = {
  name: string;
  status: UserStatus | 'all';
};

export type IUserItem = {
  id: string;
  name: string;
  email: string;
  phoneNumber: string;
  company: string;
  role: string;
  status: UserStatus;
  avatarUrl?: string;
  isVerified?: boolean;
  country?: string;
  state?: string;
  city?: string;
  address?: string;
  zipCode?: string;
};

export type IUserCard = {
  id: string;
  name: string;
  role: string;
  coverUrl: string;
  avatarUrl: string;
  totalFollowers: number;
  totalFollowing: number;
  totalPosts: number;
};

export type IUserProfileCover = {
  name?: string;
  role?: string;
  coverUrl?: string;
  avatarUrl?: string;
  country?: string;
  school?: string;
};

export type IUserProfile = {
  id: string;
  role: string;
  email: string;
  school: string;
  company: string;
  country: string;
  coverUrl: string;
  totalFollowers: number;
  totalFollowing: number;
  quote: string;
  socialLinks: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    twitter?: string;
  };
};

export type IUserProfileFollower = {
  id: string;
  name: string;
  country: string;
  avatarUrl: string;
};

export type IUserProfileFriend = {
  id: string;
  role: string;
  name: string;
  avatarUrl: string;
};

export type IUserProfileGallery = {
  id: string;
  postedAt: string | number | Date;
  title: string;
  imageUrl: string;
};

export type IUserProfilePost = {
  id: string;
  createdAt: string | number | Date;
  media: string;
  message: string;
  personLikes: Array<{ name: string; avatarUrl: string }>;
  comments: Array<{
    id: string;
    author: { id: string; avatarUrl: string; name: string };
    createdAt: string | number | Date;
    message: string;
  }>;
};

export type IUserAccountBillingHistory = {
  id: string;
  invoiceNumber: string;
  createdAt: string | number | Date;
  price: number;
};
