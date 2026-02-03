import { Component, inject } from '@angular/core';
import { ApiRequestService } from '../../services/api-request.service';
import { PageStateService } from '../../services/page-state.service';
import { TableDataComponent } from "../../components/table-data/table-data.component";
import { ModalDialogComponent } from "../../components/modal-dialog/modal-dialog.component";
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-analysis-page',
  templateUrl: './analysis-page.component.html',
  imports: [TableDataComponent, ModalDialogComponent, RouterLink],
})
export class AnalysisPageComponent {

  apiRequestService = inject(ApiRequestService)
  pageStateService = inject(PageStateService)
  router = inject(Router)

}
