import { HttpClient } from '@angular/common/http';
import { inject, Injectable, } from '@angular/core';
import jsPDF from 'jspdf';
import Konva from 'konva';
import { Equipment } from '../../models/equipement';

@Injectable({
  providedIn: 'root',
})
export class PlanService {
  http = inject(HttpClient);

  api = 'http://localhost:3000';

  // Json server
  saveProject(data: any) {
    return this.http.post(`${this.api}/projets`, data);
  }

  getProjects() {
    return this.http.get(`${this.api}/projets`);
  }

  getProject(id: number) {
    return this.http.get(`${this.api}/projets/${id}`);
  }

  updateProject(id: number, data: any) {
    return this.http.put(`${this.api}/projets/${id}`, data);
  }

  deleteProject(id: number) {
    return this.http.delete(`${this.api}/projets/${id}`);
  }

  saveEquipment(data: any) {
    return this.http.post(`${this.api}/equipments`, data);
  }

  // export
  // PNG
  exportPNG(stage: any, name: string) {
    const uri = stage.toDataURL({ pixelRatio: 2 });
    const link = document.createElement('a');
    link.download = name || 'implantation.png';
    link.href = uri;
    link.click();
  }

  // PDF
  exportPDF(stage: any, name: string) {
    const stageWidth = stage.width();
    const stageHeight = stage.height();
    const pdfWidth = 277;
    const pdfHeight = (stageHeight * pdfWidth) / stageWidth;
    const image = stage.toDataURL({ pixelRatio: 2 });
    const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    pdf.addImage(image, 'PNG', 10, 10, pdfWidth, pdfHeight);
    // pdf.text('Tyto Services', 10, 5);
    // pdf.text( new Date().toLocaleDateString(), 240, 5, );
    // pdf.setFontSize(18);
    // pdf.text( this.projectName, 10, 20, );
    pdf.save(name || 'implantation.pdf');
  }

  // grid
  drawGrid(layer: any) {
    const gridSize = 50;

    for (let i = 0; i < 5000; i += gridSize) {
      layer.add(
        new Konva.Line({
          points: [i, 0, i, 5000],
          stroke: '#ddd',
          strokeWidth: 1,
        }),
      );

      layer.add(
        new Konva.Line({
          points: [0, i, 5000, i],
          stroke: '#ddd',
          strokeWidth: 1,
        }),
      );
    }
  }

  createEquipment(){
    const equipment: Equipment = {
      id: crypto.randomUUID(),
      type: 'camera',
      x: 100,
      y: 100,
      width: 80,
      height: 80,
      rotation: 0,
      image: 'assets/img/023-camera-de-securite-2.png',
    };
    return equipment;
  }

  // Create rect
  addRect(x: number, y: number, stage?: any) {
    const rect = new Konva.Rect({
      id: crypto.randomUUID(),
      x: x,
      y: y,
      width: 50,
      height: 50,
      fill: '#2563eb',
      cornerRadius: 10,
      draggable: true,
      type: 'rect',
    });
    // rect.on('dragstart', () => {
    //   stage.draggable(false);
    // });

    // rect.on('dragend', () => {
    //   stage.draggable(true);
    // });

    return rect;
  }
  // Create circle
  addCircle(x: number, y: number, stage?: any) {
    const circle = new Konva.Circle({
      id: crypto.randomUUID(),
      x: x,
      y: y,
      radius: 25,
      fill: '#2563eb',
      cornerRadius: 10,
      draggable: true,
      type: 'circle',
    });
    // circle.on('dragstart', () => {
    //   stage.draggable(false);
    // });

    // circle.on('dragend', () => {
    //   stage.draggable(true);
    // });

    return circle;
  }


}
