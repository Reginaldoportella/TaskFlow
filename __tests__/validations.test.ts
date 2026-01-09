import { registerSchema, loginSchema, createTaskSchema } from '@/lib/validations';

describe('Validation Schemas', () => {
  describe('Register Schema', () => {
    it('should validate correct registration data', () => {
      const data = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123',
      };
      
      const result = registerSchema.safeParse(data);
      expect(result.success).toBe(true);
    });

    it('should reject invalid email', () => {
      const data = {
        name: 'John Doe',
        email: 'invalid-email',
        password: 'password123',
      };
      
      const result = registerSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it('should reject short password', () => {
      const data = {
        name: 'John Doe',
        email: 'john@example.com',
        password: '123',
      };
      
      const result = registerSchema.safeParse(data);
      expect(result.success).toBe(false);
    });
  });

  describe('Login Schema', () => {
    it('should validate correct login data', () => {
      const data = {
        email: 'john@example.com',
        password: 'password123',
      };
      
      const result = loginSchema.safeParse(data);
      expect(result.success).toBe(true);
    });
  });

  describe('Create Task Schema', () => {
    it('should validate correct task data', () => {
      const data = {
        title: 'Test Task',
        description: 'Test description',
        priority: 'HIGH',
        status: 'TODO',
      };
      
      const result = createTaskSchema.safeParse(data);
      expect(result.success).toBe(true);
    });

    it('should reject empty title', () => {
      const data = {
        title: '',
        priority: 'HIGH',
      };
      
      const result = createTaskSchema.safeParse(data);
      expect(result.success).toBe(false);
    });

    it('should apply default values', () => {
      const data = {
        title: 'Test Task',
      };
      
      const result = createTaskSchema.safeParse(data);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.status).toBe('TODO');
        expect(result.data.priority).toBe('MEDIUM');
      }
    });
  });
});
