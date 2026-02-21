import { Decoder, string, nullable, boolean, object, hardcoded, either } from 'decoders';
import { PublicUser } from './user';

export interface Profile extends PublicUser {
  email?: string;
  following: boolean;
}

export const profileDecoder: Decoder<Profile> = object({
  username: string,
  bio: nullable(string),
  image: nullable(string),
  email: either(string, hardcoded(undefined)),
  following: either(boolean, hardcoded(false)),
});
