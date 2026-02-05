import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';
import { ShoppingService } from './shopping.service';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { InternalServerErrorException } from '@nestjs/common';

// Mock GoogleGenerativeAI
jest.mock('@google/generative-ai');

describe('ShoppingService', () => {
  let service: ShoppingService;
  let mockGenerateContent: jest.Mock;
  let mockGetGenerativeModel: jest.Mock;

  beforeEach(async () => {
    mockGenerateContent = jest.fn();
    mockGetGenerativeModel = jest.fn().mockReturnValue({
      generateContent: mockGenerateContent,
    });

    (GoogleGenerativeAI as jest.Mock).mockImplementation(() => ({
      getGenerativeModel: mockGetGenerativeModel,
    }));

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ShoppingService,
        {
          provide: ConfigService,
          useValue: {
            get: jest.fn().mockReturnValue('test-api-key'),
          },
        },
      ],
    }).compile();

    service = module.get<ShoppingService>(ShoppingService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should initialize with correct model config', () => {
     // The initialization happens in constructor, so checking the mock call
     expect(GoogleGenerativeAI).toHaveBeenCalledWith('test-api-key');
     expect(mockGetGenerativeModel).toHaveBeenCalledWith({
        model: 'gemini-1.5-flash',
        generationConfig: {
            temperature: 0.7,
            responseMimeType: 'application/json',
        },
    });
  });

  it('should return recommendations on success', async () => {
    const mockResponse = {
      query: 'test query',
      recommendations: [
        {
           id: '1',
           name: 'Product Name',
           brand: 'Brand',
           price: 25.00,
           description: 'Why this works',
           keyIngredients: ['Ingredient A'],
           skinTypes: ['All'],
           benefits: ['Hydrating'],
           imageUrl: 'placeholder',
           rating: 4.5
        }
      ],
      reasoning: 'Summary of choice'
    };

    mockGenerateContent.mockResolvedValue({
      response: {
        text: () => JSON.stringify(mockResponse),
      },
    });

    const result = await service.getRecommendations('test query');
    expect(result).toBeDefined();
    expect(result.query).toBe('test query');
    expect(result.recommendations).toHaveLength(1);
  });

  it('should throw InternalServerErrorException on error', async () => {
    mockGenerateContent.mockRejectedValue(new Error('API Error'));

    await expect(service.getRecommendations('test query')).rejects.toThrow(
      InternalServerErrorException,
    );
  });
});
