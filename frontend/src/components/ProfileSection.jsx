import { useAuth } from '../context/AuthContext';

const ProfileSection = () => {
  const { user } = useAuth();

  if (!user) return null;

  const firstName = user.name.split(' ')[0];

  return (
    <div className="flex items-center space-x-3">
      <div className="h-10 w-10 rounded-full bg-ayur-green flex items-center justify-center text-white font-semibold">
        {firstName.charAt(0).toUpperCase()}
      </div>
      <div className="bg-gray-100 rounded-lg px-4 py-2">
        <p className="text-sm text-gray-600">Hi,</p>
        <p className="font-semibold text-gray-900">{firstName}</p>
      </div>
    </div>
  );
};

export default ProfileSection;
