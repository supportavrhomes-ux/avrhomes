import { FacebookSocialButton } from './FacebookSocialButton';
import { InstagramSocialButton } from './InstagramSocialButton';
import { YouTubeSocialButton } from './YouTubeSocialButton';

export function SocialMediaGroup() {
  return (
    <div className="avr-social-group">
      <FacebookSocialButton />
      <InstagramSocialButton />
      <YouTubeSocialButton />
    </div>
  );
}
