import { Controller, Post, Body, HttpException, HttpStatus } from '@nestjs/common';
import { ShoppingService } from './shopping.service';
import type { ShoppingRequest, ShoppingResponse } from '../common/types/shopping.types';

@Controller('shopping')
export class ShoppingController {
    constructor(private readonly shoppingService: ShoppingService) { }

    @Post()
    async getRecommendations(
        @Body() request: ShoppingRequest,
    ): Promise<ShoppingResponse> {
        if (!request.query || request.query.trim().length === 0) {
            throw new HttpException(
                'Query is required',
                HttpStatus.BAD_REQUEST,
            );
        }

        try {
            return await this.shoppingService.getRecommendations(request.query);
        } catch (error) {
            throw new HttpException(
                error.message || 'Failed to process request',
                HttpStatus.INTERNAL_SERVER_ERROR,
            );
        }
    }
}
