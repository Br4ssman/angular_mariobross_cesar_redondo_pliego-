import { TestBed } from '@angular/core/testing';
import { ItemsService } from './items.service';

describe('ItemsService', () => {
  let service: ItemsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ItemsService);
  });

  it('debe añadir un item correctamente', (done) => {
    const mockItem = { name: 'Mario', type: 'Fontanero' };
    service.add(mockItem);

    service.items$.subscribe(items => {
      expect(items.length).toBe(1);
      expect(items[0].name).toBe('Mario');
      done();
    });
  });

  it('debe eliminar un item por índice', (done) => {
    service.add({ name: 'A' });
    service.add({ name: 'B' });
    service.remove(0);

    service.items$.subscribe(items => {
      expect(items.length).toBe(1);
      expect(items[0].name).toBe('B');
      done();
    });
  });
});