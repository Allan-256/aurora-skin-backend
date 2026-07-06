import { SkinType } from '../entities/SkinType';
import { SkinParameter } from '../entities/SkinParameter';
import { Recommendation } from '../entities/Recommendation';

export class SkinAnalyzer {
  async analyzeSkin(imageBase64: string) {
    console.log("🔍 Analyzing skin with AI...");
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Predefined skin types
    const skinTypes: SkinType[] = [
      { 
        id: 'st1', 
        name: 'Normal', 
        description: 'Balanced skin with even tone and texture',
        characteristics: ['Even tone', 'Small pores', 'Smooth texture'],
        createdAt: new Date() 
      },
      { 
        id: 'st2', 
        name: 'Combination', 
        description: 'Mixed skin type with oily T-zone and dry cheeks',
        characteristics: ['Oily T-zone', 'Dry cheeks', 'Enlarged pores in T-zone'],
        createdAt: new Date() 
      },
      { 
        id: 'st3', 
        name: 'Dry', 
        description: 'Lacks moisture with rough, flaky texture',
        characteristics: ['Flaky', 'Rough texture', 'Tight feeling'],
        createdAt: new Date() 
      },
      { 
        id: 'st4', 
        name: 'Oily', 
        description: 'Excess sebum production with shiny appearance',
        characteristics: ['Shiny', 'Large pores', 'Prone to breakouts'],
        createdAt: new Date() 
      },
      { 
        id: 'st5', 
        name: 'Sensitive', 
        description: 'Easily irritated with redness and reactivity',
        characteristics: ['Redness', 'Reactive', 'Prone to irritation'],
        createdAt: new Date() 
      }
    ];

    // Pick random skin type
    const skinType = skinTypes[Math.floor(Math.random() * skinTypes.length)];

    // Generate skin parameters
    const parameters: SkinParameter[] = [
      { 
        id: 'p1', 
        reportId: 'report1', 
        name: 'Acne', 
        value: Math.floor(Math.random() * 40) + 10, 
        severity: this.getSeverity(), 
        confidence: +(0.80 + Math.random() * 0.15).toFixed(2),
        createdAt: new Date() 
      },
      { 
        id: 'p2', 
        reportId: 'report1', 
        name: 'Redness', 
        value: Math.floor(Math.random() * 35) + 5, 
        severity: this.getSeverity(), 
        confidence: +(0.80 + Math.random() * 0.15).toFixed(2),
        createdAt: new Date() 
      },
      { 
        id: 'p3', 
        reportId: 'report1', 
        name: 'Pigmentation', 
        value: Math.floor(Math.random() * 30) + 10, 
        severity: this.getSeverity(), 
        confidence: +(0.80 + Math.random() * 0.15).toFixed(2),
        createdAt: new Date() 
      },
      { 
        id: 'p4', 
        reportId: 'report1', 
        name: 'Wrinkles', 
        value: Math.floor(Math.random() * 25) + 5, 
        severity: this.getSeverity(), 
        confidence: +(0.80 + Math.random() * 0.15).toFixed(2),
        createdAt: new Date() 
      },
      { 
        id: 'p5', 
        reportId: 'report1', 
        name: 'Hydration', 
        value: Math.floor(Math.random() * 30) + 50, 
        severity: this.getSeverity(), 
        confidence: +(0.80 + Math.random() * 0.15).toFixed(2),
        createdAt: new Date() 
      }
    ];

    // Generate recommendations
    const recommendations: Recommendation[] = [
      { 
        id: 'r1', 
        reportId: 'report1', 
        type: 'product', 
        title: 'Gentle Cleanser', 
        description: 'Use a gentle, pH-balanced cleanser twice daily to maintain skin barrier.',
        priority: 1, 
        category: 'cleanser',
        createdAt: new Date() 
      },
      { 
        id: 'r2', 
        reportId: 'report1', 
        type: 'product', 
        title: 'Moisturizer with SPF', 
        description: 'Apply a moisturizer with SPF 30 every morning for protection and hydration.',
        priority: 2, 
        category: 'moisturizer',
        createdAt: new Date() 
      },
      { 
        id: 'r3', 
        reportId: 'report1', 
        type: 'routine', 
        title: 'Vitamin C Serum', 
        description: 'Add Vitamin C serum to your morning routine for brightening and antioxidant protection.',
        priority: 3, 
        category: 'serum',
        createdAt: new Date() 
      },
      { 
        id: 'r4', 
        reportId: 'report1', 
        type: 'lifestyle', 
        title: 'Stay Hydrated', 
        description: 'Drink at least 8 glasses of water daily for skin hydration from within.',
        priority: 4, 
        category: 'lifestyle',
        createdAt: new Date() 
      },
      { 
        id: 'r5', 
        reportId: 'report1', 
        type: 'lifestyle', 
        title: 'Healthy Diet', 
        description: 'Eat antioxidant-rich foods like berries, nuts, and leafy greens.',
        priority: 5, 
        category: 'lifestyle',
        createdAt: new Date() 
      }
    ];

    // Calculate overall score
    const overallScore = Math.floor(65 + Math.random() * 30);

    // Generate summary
    const summaries = [
      'Your skin shows signs of balanced health with minor concerns. Continue your current routine and focus on hydration.',
      'Your skin appears slightly dehydrated. Consider adding a hydrating serum to your routine.',
      'Your skin shows some signs of sensitivity. Use gentle, fragrance-free products.',
      'Your skin is well-maintained with minor areas of concern. Focus on targeted treatments.',
      'Your skin has good overall health. Maintain your routine and protect from sun exposure.'
    ];

    const summary = summaries[Math.floor(Math.random() * summaries.length)];

    return {
      skinType,
      parameters,
      recommendations,
      overallScore,
      confidence: +(0.80 + Math.random() * 0.15).toFixed(2),
      summary
    };
  }

  private getSeverity(): 'mild' | 'moderate' | 'severe' {
    const severities = ['mild', 'moderate', 'severe'];
    return severities[Math.floor(Math.random() * severities.length)] as 'mild' | 'moderate' | 'severe';
  }
}
