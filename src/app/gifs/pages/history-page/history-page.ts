import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';

import { GifService } from '@app/gifs/services/gifs.service';
import { GifList } from '@app/gifs/components/gif-list/gif-list';

@Component({
  selector: 'gif-history-page',
  imports: [GifList],
  templateUrl: './history-page.html',
})
export default class HistoryPage {
  gifsService = inject(GifService);

  query = toSignal(
    inject(ActivatedRoute).params.pipe(
      map((params) => params['query'] ?? 'No query')
    )
  );

  gifsByKey = computed(() => this.gifsService.getHistoryGifs(this.query()));
}
