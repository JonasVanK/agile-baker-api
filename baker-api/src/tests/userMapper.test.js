import { MapJwtUser, MapUser } from '../services/mappers/userMapper';

describe('Mapping Functions', () => {
  describe('MapJwtUser', () => {
    it('should correctly map JwtPayload to User', () => {
      const mockJwtPayload = {
        id: 1,
        first_name: 'John',
        last_name: 'Doe',
        is_admin: true,
        difficulty: 'high',
        active: true,
        image: 'image_url',
      };

      const mappedUser = MapJwtUser(mockJwtPayload);

      expect(mappedUser.id).toBe(mockJwtPayload.id);
      expect(mappedUser.first_name).toBe(mockJwtPayload.first_name);
      expect(mappedUser.last_name).toBe(mockJwtPayload.last_name);
      expect(mappedUser.is_admin).toBe(mockJwtPayload.is_admin);
      expect(mappedUser.difficulty).toBe(mockJwtPayload.difficulty);
      expect(mappedUser.active).toBe(mockJwtPayload.active);
      expect(mappedUser.image).toBe(mockJwtPayload.image);
    });
  });

  describe('MapUser', () => {
    it('should correctly map employees entity to User', () => {
      const mockEmployee = {
        people_id: 2,
        is_admin: false,
        difficulty: 'medium',
        active: true,
        image: 'employee_image_url',
        person: {
          first_name: 'Jane',
          last_name: 'Smith',
        },
      };

      const mappedUser = MapUser(mockEmployee);

      expect(mappedUser.id).toBe(mockEmployee.people_id);
      expect(mappedUser.first_name).toBe(mockEmployee.person.first_name);
      expect(mappedUser.last_name).toBe(mockEmployee.person.last_name);
      expect(mappedUser.is_admin).toBe(mockEmployee.is_admin);
      expect(mappedUser.difficulty).toBe(mockEmployee.difficulty);
      expect(mappedUser.active).toBe(mockEmployee.active);
      expect(mappedUser.image).toBe(mockEmployee.image);
    });
  });
});
