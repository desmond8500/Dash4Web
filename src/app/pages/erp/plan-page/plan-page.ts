import { Component, ElementRef, HostListener, inject, signal, TemplateRef, ViewChild, WritableSignal } from '@angular/core';
import { MainService } from '../../../services/main-service';
import Konva from 'konva';
import { Equipment } from '../../../models/equipement';
import { PlanService } from '../../../services/erp/plan-service';
import { FormsModule } from '@angular/forms';
import { ModalDismissReasons, NgbModal, NgbTooltipModule } from '@ng-bootstrap/ng-bootstrap';
import { SmallModal } from '../../../modals/small-modal/small-modal';
import { Modal } from '../../../modals/modal/modal';

@Component({
  selector: 'app-plan-page',
  imports: [FormsModule, NgbTooltipModule, SmallModal, Modal],
  templateUrl: './plan-page.html',
  styleUrl: './plan-page.scss',
})
export class PlanPage {


  // Modal
  private modalService = inject(NgbModal);
  closeResult: WritableSignal<string> = signal('');

  open(content: TemplateRef<any>) {
    this.modalService.open(content, { ariaLabelledBy: 'modal-basic-title' }).result.then(
      (result) => {
        this.closeResult.set(`Closed with: ${result}`);
      },
      (reason) => {
        this.closeResult.set(`Dismissed ${this.getDismissReason(reason)}`);
      },
    );
  }

  private getDismissReason(reason: any): string {
    switch (reason) {
      case ModalDismissReasons.ESC:
        return 'by pressing ESC';
      case ModalDismissReasons.BACKDROP_CLICK:
        return 'by clicking on a backdrop';
      default:
        return `with: ${reason}`;
    }
  }

  modalTitle = signal('Nouveau projet');

  // Services
  _main = inject(MainService);
  _plan = inject(PlanService);

  // Mouse position
  mouseX = 0;
  mouseY = 0;

  // Navigation
  back = '/';

  // Konva
  stage!: Konva.Stage;
  // layer!: Konva.Layer;

  backgroundLayer!: Konva.Layer;
  gridLayer!: Konva.Layer;
  equipmentLayer!: Konva.Layer;
  uiLayer!: Konva.Layer;

  transformer!: Konva.Transformer;

  // Variables
  equipments = signal<Equipment[]>([]);
  incendie = {
    name: 'incendie',
    equipments: [
      { id: 1, name: 'extincteur', icon: 'fire-extinguisher' },
      { id: 2, name: 'detecteur de fumée', icon: 'alarm-smoke' },
      { id: 3, name: 'Sirène', icon: 'bell-school' },
    ],
  };
  projets = signal<any[]>([]);

  @HostListener('window:resize')
  onResize() {
    this.stage.width(window.innerWidth);
    this.stage.height(window.innerHeight);
  }

  @ViewChild('container', { static: true })
  container!: ElementRef<HTMLDivElement>;

  ngOnDestroy() {
    this.stage.destroy();
  }

  ngAfterViewInit(): void {
    this.getProjects();
    // setInterval(() => {
    //   this.saveProject();
    // }, 5000);

    // Initialize stage
    this.stage = new Konva.Stage({
      container: this.container.nativeElement,
      width: window.innerWidth,
      height: window.innerHeight,
      draggable: true,
    });

    // Zoom with mouse wheel
    this.stage.on('wheel', (e) => {
      e.evt.preventDefault();

      const scaleBy = 1.05;
      const oldScale = this.stage.scaleX();
      const pointer = this.stage.getPointerPosition();
      if (!pointer) return;

      const mousePointTo = {
        x: (pointer.x - this.stage.x()) / oldScale,
        y: (pointer.y - this.stage.y()) / oldScale,
      };

      const direction = e.evt.deltaY > 0 ? -1 : 1;
      const newScale = direction > 0 ? oldScale * scaleBy : oldScale / scaleBy;

      this.stage.scale({
        x: newScale,
        y: newScale,
      });

      const newPos = {
        x: pointer.x - mousePointTo.x * newScale,
        y: pointer.y - mousePointTo.y * newScale,
      };

      this.stage.position(newPos);
      this.stage.batchDraw();
    });
    // Mouse position
    this.stage.on('mousemove', () => {
      const pos = this.stage.getPointerPosition();
      if (!pos) return;
      this.mouseX = Math.round(pos.x);
      this.mouseY = Math.round(pos.y);
    });

    this.backgroundLayer = new Konva.Layer();
    this.gridLayer = new Konva.Layer();
    this.equipmentLayer = new Konva.Layer();
    this.uiLayer = new Konva.Layer();
    this.stage.add(this.backgroundLayer);
    this.stage.add(this.gridLayer);
    this.stage.add(this.equipmentLayer);
    this.stage.add(this.uiLayer);

    this.transformer = new Konva.Transformer({
      rotateEnabled: true,
      enabledAnchors: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
    });

    this.uiLayer.add(this.transformer);
    this._plan.drawGrid(this.gridLayer);

    window.addEventListener('click', () => {
      this.closeContextMenu();
    });
  }

  duplicateEquipment() {
    const id = this.contextMenu().equipmentId;
    const equipment = this.equipments().find((i) => i.id === id);
    if (!equipment) return;
    const copy = {
      ...equipment,
      id: crypto.randomUUID(),
      x: equipment.x + 40,
      y: equipment.y + 40,
    };

    this.equipments.update((items) => [...items, copy]);

    this.renderEquipments();

    this.closeContextMenu();
  }

  renderEquipments() {
    this.equipmentLayer.destroyChildren();
    this.equipments().forEach((equipment) => {
      this.drawEquipment(equipment);
    });

    this.equipmentLayer.batchDraw();
  }

  selectedEquipment = signal<any>(null);

  editEquipment() {
    const id = this.contextMenu().equipmentId;
    const equipment = this.equipments().find((i) => i.id === id);
    this.selectedEquipment.set(equipment);
    this.closeContextMenu();
  }

  closeProperties() {
    this.selectedEquipment.set(null);
  }

  constructor() {}

  ngOnInit() {
    this.getProjects();
  }

  // Add camera
  addCarre() {
    const equipment: Equipment = this._plan.createEquipment();

    this.equipments.update((items) => [...items, equipment]);
    this.drawEquipment(equipment);
  }
  // Add camera
  addCamera() {
    const equipment: Equipment = this._plan.createEquipment();

    this.equipments.update((items) => [...items, equipment]);
    this.drawEquipment(equipment);
  }

  // Draw
  drawEquipment(equipment: Equipment, type: string = 'carre') {
    let equip = null;
    if (type === 'carre') {
      equip = this._plan.addRect(equipment.x, equipment.y);
    }

    equip?.on('dragend', () => {
      this.updateEquipmentPosition(equipment.id, equip.x(), equip.y());
    });

    equip?.on('click', () => {
      this.selectEquipment(equip);
    });

    // equip.on('dragstart', () => {
    //   this.stage.draggable(false);
    // });

    // rect.on('dragend', () => {
    //   this.stage.draggable(true);
    // });

    // rect.on('dragmove', () => {
    //   const gridSize = 20;
    //   rect.x(Math.round(rect.x() / gridSize) * gridSize);
    //   rect.y(Math.round(rect.y() / gridSize) * gridSize);
    // });

    equip?.on('contextmenu', (e) => {
      e.evt.preventDefault();

      const pointer = this.stage.getPointerPosition();

      if (!pointer) return;

      this.contextMenu.set({
        visible: true,

        x: e.evt.clientX,
        y: e.evt.clientY,

        equipmentId: equipment.id,
      });
    });

    this.equipmentLayer.add(equip!);
    this.equipmentLayer.draw();
  }

  // Mettre à jour la position d'un équipement
  updateEquipmentPosition(id: string, x: number, y: number) {
    this.equipments.update((items) =>
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              x,
              y,
            }
          : item,
      ),
    );
  }

  // images
  add_image() {
    const imageObj = new Image();
    imageObj.src = 'img/023-camera-de-securite-2.png';

    const image = new Konva.Image({
      image: imageObj,
      type: 'image',
      x: 100,
      y: 100,
      width: 80,
      height: 80,
      draggable: true,
    });

    image.on('dragend', () => {
      this.updateEquipmentPosition(crypto.randomUUID(), image.x(), image.y());
    });

    image.on('click', () => {
      this.selectEquipment(image);
    });

    image.on('dragstart', () => {
      this.stage.draggable(false);
    });

    image.on('dragend', () => {
      this.stage.draggable(true);
    });

    this.equipmentLayer.add(image);

    this.equipmentLayer.draw();
  }

  // API
  editorService = inject(PlanService);
  projectName = '';

  saveProject() {
    this.editorService
      .saveProject({
        name: this.projectName,
        equipments: this.equipments(),
      })
      .subscribe({
        next: (res) => {
          console.log(res);
          this.modalService.dismissAll();
        },
      });
  }
  projects: any[] = [];
  getProjects() {
    this.editorService.getProjects().subscribe({
      next: (data) => {
        console.log(data);
        this.projets.set(data as any[]);
      },
    });
  }

  selectedProject: any = null;

  getProject(id: number) {
    this.editorService.getProject(id).subscribe({
      next: (data: any) => {
        console.log(data);
        this.selectedProject = data;
        this.projectName = data.name;
        this.equipments.set(data.equipments || []);

        this.renderEquipments();
      },
    });
  }

  updateProject() {
    if (!this.selectedProject.id) return;

    this.editorService
      .updateProject(this.selectedProject.id, {
        name: this.projectName,
        equipments: this.equipments(),
      })
      .subscribe({
        next: (res) => {
          console.log(res);
        },
      });
  }

  deleteProject(id: number) {
    this.editorService.deleteProject(id).subscribe({
      next: () => {
        this.getProjects();
      },
    });
  }

  // Drag and drop

  dragType: string = '';

  onDragStart(event: DragEvent, type: string) {
    this.dragType = type;
  }
  onDragOver(event: DragEvent) {
    event.preventDefault();
  }
  onDrop(event: DragEvent) {
    event.preventDefault();
    const rect = this.container.nativeElement.getBoundingClientRect();
    const pointer = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    const transform = this.stage.getAbsoluteTransform().copy();
    transform.invert();
    const pos = transform.point(pointer);
    this.addEquipment(this.dragType, pos.x, pos.y);
  }
  addEquipment(type: string, x: number, y: number) {
    const equipment: Equipment = {
      id: crypto.randomUUID(),
      type,
      x,
      y,
      width: 80,
      height: 80,
      rotation: 0,
      image:
        type === 'camera'
          ? 'assets/img/023-camera-de-securite-2.png'
          : 'assets/img/023-camera-de-securite-2.png',
    };
    this.equipments.update((items) => [...items, equipment]);
    this.renderEquipments();
  }

  // Traité ==================================================
  // Export PNG
  exportPNG() {
    this._plan.exportPNG(this.stage, this.projectName);
  }
  // Export PDF
  exportPDF() {
    this._plan.exportPDF(this.stage, this.projectName);
  }

  // Zoom
  zoomIn() {
    const scale = this.stage.scaleX();
    this.stage.scale({
      x: scale * 1.1,
      y: scale * 1.1,
    });

    this.stage.batchDraw();
  }

  zoomOut() {
    const scale = this.stage.scaleX();

    this.stage.scale({
      x: scale / 1.1,
      y: scale / 1.1,
    });

    this.stage.batchDraw();
  }

  resetView() {
    this.stage.scale({
      x: 1,
      y: 1,
    });

    this.stage.position({
      x: 0,
      y: 0,
    });

    this.stage.batchDraw();
  }
  // Gestion de la grille
  gridEnabled = signal(true);
  toggleGrid() {
    this.gridEnabled.update((v) => !v);
    this.gridLayer.visible(this.gridEnabled());
    this.gridLayer.batchDraw();
  }

  // Upload plan
  uploadPlan(event: any) {
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      const imageObj = new Image();
      imageObj.src = reader.result as string;
      imageObj.onload = () => {
        const background = new Konva.Image({
          image: imageObj,
          x: 0,
          y: 0,
          width: imageObj.width,
          height: imageObj.height,
        });
        this.backgroundLayer.add(background);
        background.moveToBottom();
        this.backgroundLayer.draw();
      };
    };

    reader.readAsDataURL(file);
  }

  // Equipemement
  selectEquipment(node: Konva.Node) {
    this.transformer.nodes([node]);
    this.equipmentLayer.draw();
  }
  deleteEquipment() {
    const id = this.contextMenu().equipmentId;
    this.equipments.update((items) => items.filter((i) => i.id !== id));
    this.renderEquipments();
    this.closeContextMenu();
  }

  // Menu contextuel
  contextMenu = signal({
    visible: false,
    x: 0,
    y: 0,
    equipmentId: '',
  });
  closeContextMenu() {
    this.contextMenu.update((menu) => ({
      ...menu,
      visible: false,
    }));
  }

  reload() {
    window.location.reload();
  }
}
